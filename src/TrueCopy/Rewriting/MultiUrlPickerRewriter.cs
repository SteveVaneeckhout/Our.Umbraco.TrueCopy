using System.Text.Json.Nodes;
using UmbConstants = Umbraco.Cms.Core.Constants;

namespace Our.Umbraco.TrueCopy.Rewriting;

/// <summary>
///     <c>Umbraco.MultiUrlPicker</c> - a JSON array of link objects.
/// </summary>
/// <remarks>
///     Umbraco 17 persists <c>{ name, target, udi, url, queryString, culture }</c>; an internal link has
///     <c>udi</c>, an external one has <c>url</c> and is left alone. Older values can also carry
///     <c>type</c>/<c>unique</c>, which v18 no longer writes but still reads - working on the JSON tree
///     rather than a model means those survive a rewrite instead of being silently dropped.
/// </remarks>
public sealed class MultiUrlPickerRewriter : ILinkRewriter
{
    public bool CanRewrite(string propertyEditorAlias)
        => propertyEditorAlias == UmbConstants.PropertyEditors.Aliases.MultiUrlPicker;

    public string? Rewrite(string value, RewriteContext context)
    {
        if (JsonRewriting.TryParse(value) is not JsonArray links)
        {
            return null;
        }

        var changed = false;

        foreach (JsonNode? link in links)
        {
            if (link is not JsonObject entry)
            {
                continue;
            }

            DocumentUdi.TryParse(entry.GetString("udi"), out Guid? udiTarget);
            changed |= RewriteUdi(entry, udiTarget, context);
            changed |= RewriteLegacyUnique(entry, udiTarget, context);
        }

        return changed ? links.ToJsonString() : null;
    }

    private static bool RewriteUdi(JsonObject entry, Guid? target, RewriteContext context)
    {
        if (target is null)
        {
            return false;
        }

        Guid? copy = context.ResolveDocument(target.Value);
        if (copy is null)
        {
            return false;
        }

        entry["udi"] = DocumentUdi.Format(copy.Value);
        return true;
    }

    private static bool RewriteLegacyUnique(JsonObject entry, Guid? udiTarget, RewriteContext context)
    {
        if (!string.Equals(entry.GetString("type"), UmbConstants.UdiEntityType.Document,
                StringComparison.OrdinalIgnoreCase) ||
            !Guid.TryParse(entry.GetString("unique"), out Guid target))
        {
            return false;
        }

        // An entry carrying both forms is one link, and it has already been counted (or reported) for
        // its udi. Repoint the second form to match without counting the link twice.
        if (target == udiTarget)
        {
            if (!context.TryGetCopy(target, out Guid sameCopy))
            {
                return false;
            }

            entry["unique"] = sameCopy.ToString();
            return true;
        }

        Guid? copy = context.ResolveDocument(target);
        if (copy is null)
        {
            return false;
        }

        entry["unique"] = copy.Value.ToString();
        return true;
    }
}
