using Our.Umbraco.TrueCopy.Services;

namespace Our.Umbraco.TrueCopy.Tests;

[TestClass]
public class TrueCopyOperationTests
{
    private readonly TrueCopyOperationAccessor _accessor = new();

    [TestMethod]
    public void There_is_no_operation_outside_a_scope()
    {
        using (_accessor.Begin())
        {
        }

        Assert.IsNull(_accessor.Current);
    }

    [TestMethod]
    public void A_nested_scope_puts_the_outer_operation_back()
    {
        using TrueCopyOperationAccessor.Scope outer = _accessor.Begin();

        using (TrueCopyOperationAccessor.Scope inner = _accessor.Begin())
        {
            Assert.AreSame(inner.Operation, _accessor.Current);
        }

        Assert.AreSame(outer.Operation, _accessor.Current);
    }

    [TestMethod]
    public void Disposing_a_scope_twice_does_not_clear_an_operation_started_since()
    {
        TrueCopyOperationAccessor.Scope first = _accessor.Begin();
        first.Dispose();

        using TrueCopyOperationAccessor.Scope second = _accessor.Begin();
        first.Dispose();

        Assert.AreSame(second.Operation, _accessor.Current);
    }
}
