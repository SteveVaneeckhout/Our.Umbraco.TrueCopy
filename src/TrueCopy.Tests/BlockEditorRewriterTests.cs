using System.Text.Json.Nodes;
using Our.Umbraco.TrueCopy.Rewriting;

namespace Our.Umbraco.TrueCopy.Tests;

[TestClass]
public class BlockEditorRewriterTests
{
    private static readonly Guid ElementTypeKey = new("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa");

    private readonly BlockEditorRewriter _rewriter = new();

    private static string BlockList(JsonArray contentData, JsonArray? settingsData = null)
        => new JsonObject
        {
            ["layout"] = new JsonObject
            {
                ["Umbraco.BlockList"] = new JsonArray(
                    new JsonObject { ["contentKey"] = "cccccccc-cccc-cccc-cccc-cccccccccccc" }),
            },
            ["contentData"] = contentData,
            ["settingsData"] = settingsData ?? new JsonArray(),
            ["expose"] = new JsonArray(
                new JsonObject { ["contentKey"] = "cccccccc-cccc-cccc-cccc-cccccccccccc", ["culture"] = null }),
        }.ToJsonString();

    private static JsonObject Block(params JsonObject[] values)
        => new()
        {
            ["key"] = "cccccccc-cccc-cccc-cccc-cccccccccccc",
            ["contentTypeKey"] = ElementTypeKey.ToString(),
            ["values"] = new JsonArray(values.Cast<JsonNode?>().ToArray()),
        };

    private static JsonObject Value(string alias, JsonNode? value, string? editorAlias)
    {
        var property = new JsonObject { ["alias"] = alias, ["value"] = value, ["culture"] = null, ["segment"] = null };
        if (editorAlias is not null)
        {
            property["editorAlias"] = editorAlias;
        }

        return property;
    }

    [TestMethod]
    public void Rewrites_a_picker_nested_in_a_block()
    {
        RewriteContext context = RewriteFixture.Context();
        string value = BlockList(new JsonArray(
            Block(Value("link", RewriteFixture.Udi(RewriteFixture.Original), "Umbraco.ContentPicker"))));

        string? result = _rewriter.Rewrite(value, context);

        Assert.IsNotNull(result);
        Assert.Contains(RewriteFixture.Udi(RewriteFixture.Copy), result);
        Assert.AreEqual(1, context.RewrittenLinkCount);
    }

    [TestMethod]
    public void Rewrites_a_picker_in_settings_data_too()
    {
        RewriteContext context = RewriteFixture.Context();
        string value = BlockList(
            new JsonArray(),
            new JsonArray(Block(Value("link", RewriteFixture.Udi(RewriteFixture.Original), "Umbraco.ContentPicker"))));

        Assert.IsNotNull(_rewriter.Rewrite(value, context));
        Assert.AreEqual(1, context.RewrittenLinkCount);
    }

    [TestMethod]
    public void Recurses_into_a_block_nested_in_a_block()
    {
        RewriteContext context = RewriteFixture.Context();

        JsonNode inner = JsonNode.Parse(BlockList(new JsonArray(
            Block(Value("deepLink", RewriteFixture.Udi(RewriteFixture.Original), "Umbraco.ContentPicker")))))!;

        string value = BlockList(new JsonArray(Block(Value("innerBlocks", inner, "Umbraco.BlockList"))));

        string? result = _rewriter.Rewrite(value, context);

        Assert.IsNotNull(result);
        Assert.Contains(RewriteFixture.Udi(RewriteFixture.Copy), result);
        Assert.DoesNotContain(RewriteFixture.Udi(RewriteFixture.Original), result);
        Assert.AreEqual(1, context.RewrittenLinkCount);

        // A nested block value is stored as inline JSON, and must come back as inline JSON rather than a
        // JSON-encoded string - Umbraco could not read the latter.
        JsonObject root = (JsonObject)JsonNode.Parse(result)!;
        JsonNode? rewrittenInner = root["contentData"]![0]!["values"]![0]!["value"];
        Assert.IsInstanceOfType<JsonObject>(rewrittenInner);
    }

    [TestMethod]
    public void Keeps_layout_expose_and_the_block_keys_untouched()
    {
        RewriteContext context = RewriteFixture.Context();
        string value = BlockList(new JsonArray(
            Block(Value("link", RewriteFixture.Udi(RewriteFixture.Original), "Umbraco.ContentPicker"))));

        string? result = _rewriter.Rewrite(value, context);

        Assert.IsNotNull(result);
        JsonObject before = (JsonObject)JsonNode.Parse(value)!;
        JsonObject after = (JsonObject)JsonNode.Parse(result)!;

        Assert.AreEqual(before["layout"]!.ToJsonString(), after["layout"]!.ToJsonString());
        Assert.AreEqual(before["expose"]!.ToJsonString(), after["expose"]!.ToJsonString());
        Assert.AreEqual(
            before["contentData"]![0]!["contentTypeKey"]!.GetValue<string>(),
            after["contentData"]![0]!["contentTypeKey"]!.GetValue<string>());
        Assert.AreEqual(
            before["contentData"]![0]!["key"]!.GetValue<string>(),
            after["contentData"]![0]!["key"]!.GetValue<string>());
    }

    [TestMethod]
    public void Falls_back_to_the_content_type_when_editorAlias_is_missing()
    {
        // Values written by an older Umbraco carry no editorAlias. Guessing the editor from the value's
        // shape is how a rewriter starts corrupting data, so the element type is consulted instead.
        var resolved = new List<(Guid, string)>();
        RewriteContext context = RewriteFixture.Context(nestedEditorAliasResolver: (typeKey, alias) =>
        {
            resolved.Add((typeKey, alias));
            return "Umbraco.ContentPicker";
        });

        string value = BlockList(new JsonArray(
            Block(Value("link", RewriteFixture.Udi(RewriteFixture.Original), editorAlias: null))));

        string? result = _rewriter.Rewrite(value, context);

        Assert.IsNotNull(result);
        Assert.Contains(RewriteFixture.Udi(RewriteFixture.Copy), result);
        Assert.AreEqual((ElementTypeKey, "link"), Assert.ContainsSingle(resolved));
    }

    [TestMethod]
    public void Skips_a_value_whose_editor_cannot_be_determined()
    {
        RewriteContext context = RewriteFixture.Context();
        string value = BlockList(new JsonArray(
            Block(Value("link", RewriteFixture.Udi(RewriteFixture.Original), editorAlias: null))));

        Assert.IsNull(_rewriter.Rewrite(value, context));
    }

    [TestMethod]
    public void Returns_null_when_no_nested_value_pointed_at_a_copy()
    {
        RewriteContext context = RewriteFixture.Context();
        string value = BlockList(new JsonArray(
            Block(Value("link", RewriteFixture.Udi(RewriteFixture.Outside), "Umbraco.ContentPicker"))));

        Assert.IsNull(_rewriter.Rewrite(value, context));
        Assert.ContainsSingle(context.ExternalReferences);
    }

    [TestMethod]
    [DataRow("{ not json")]
    [DataRow("[]")]
    [DataRow("{\"contentData\":\"nonsense\"}")]
    [DataRow("{\"contentData\":[{\"values\":42}]}")]
    public void Never_throws_on_a_value_it_cannot_read(string value)
        => Assert.IsNull(_rewriter.Rewrite(value, RewriteFixture.Context()));

    /// <summary>A third-party rewriter that resolves the link it finds, then returns whatever it is told to.</summary>
    private sealed class ScriptedRewriter(string? output) : ILinkRewriter
    {
        public const string Alias = "Test.Scripted";

        public bool CanRewrite(string propertyEditorAlias) => propertyEditorAlias == Alias;

        public string? Rewrite(string value, RewriteContext context)
        {
            context.ResolveDocument(RewriteFixture.Original);
            return output;
        }
    }

    private static RewriteContext ContextWith(ILinkRewriter extra)
        => new(
            new Dictionary<Guid, Guid> { [RewriteFixture.Original] = RewriteFixture.Copy },
            rewriters: new LinkRewriterCollection(() => [extra, new ContentPickerRewriter(), new BlockEditorRewriter()]));

    [TestMethod]
    [DataRow("not json at all")]
    [DataRow("null")]
    public void Leaves_an_inline_json_value_alone_when_its_rewriter_returns_something_that_is_not_json(string output)
    {
        RewriteContext context = ContextWith(new ScriptedRewriter(output));
        var inline = new JsonObject { ["target"] = RewriteFixture.Original.ToString() };
        string value = BlockList(new JsonArray(Block(Value("custom", inline, ScriptedRewriter.Alias))));

        Assert.IsNull(_rewriter.Rewrite(value, context));
        Assert.AreEqual(0, context.RewrittenLinkCount);
    }

    [TestMethod]
    public void Keeps_the_rest_of_the_block_when_one_inline_value_cannot_be_written_back()
    {
        RewriteContext context = ContextWith(new ScriptedRewriter("not json"));
        var inline = new JsonObject { ["target"] = RewriteFixture.Original.ToString() };
        string value = BlockList(new JsonArray(Block(
            Value("custom", inline, ScriptedRewriter.Alias),
            Value("link", RewriteFixture.Udi(RewriteFixture.Original), "Umbraco.ContentPicker"))));

        string? result = _rewriter.Rewrite(value, context);

        Assert.IsNotNull(result);
        JsonArray values = (JsonArray)JsonNode.Parse(result)!["contentData"]![0]!["values"]!;
        Assert.AreEqual(inline.ToJsonString(), values[0]!["value"]!.ToJsonString());
        Assert.AreEqual(RewriteFixture.Udi(RewriteFixture.Copy), values[1]!["value"]!.GetValue<string>());
        Assert.AreEqual(1, context.RewrittenLinkCount);
    }

    [TestMethod]
    public void Does_not_count_links_a_nested_rewriter_resolved_but_did_not_rewrite()
    {
        RewriteContext context = ContextWith(new ScriptedRewriter(null));
        string value = BlockList(new JsonArray(Block(Value("custom", "anything", ScriptedRewriter.Alias))));

        Assert.IsNull(_rewriter.Rewrite(value, context));
        Assert.AreEqual(0, context.RewrittenLinkCount);
    }

}
