<template>
  <section>
    <h1 class="h3 mb-3">Abstract Factory Pattern</h1>

    <p class="mb-3">
      Provide an interface for creating families of related or dependent objects without specifying
      their concrete classes. It’s like a factory of factories.
    </p>

    <h3 class="h6 text-uppercase text-muted">Without Abstract Factory</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// The "Inconsistent UI" problem
class AppConfig {
  public string Theme { get; set; }

  public void ApplyTheme() {
    if (Theme == "Dark") {
      var button = new DarkButton();
      var checkbox = new DarkCheckbox();
    } else if (Theme == "Light") {
      var button = new LightButton();
      var checkbox = new LightCheckbox();
    }
    // Mixing DarkButton with LightCheckbox is possible (and bad).
    // Client code is tightly coupled to concrete classes.
  }
}</code></pre>
    </div>

    <h3 class="h6 text-uppercase text-muted">With Abstract Factory</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// 1. The Family Interfaces
public interface IButton { void Render(); }
public interface ICheckbox { void Render(); }

// 2. Concrete Products (The Families)
public class DarkButton : IButton { public void Render() => Console.WriteLine("Dark Button"); }
public class DarkCheckbox : ICheckbox { public void Render() => Console.WriteLine("Dark Checkbox"); }

public class LightButton : IButton { public void Render() => Console.WriteLine("Light Button"); }
public class LightCheckbox : ICheckbox { public void Render() => Console.WriteLine("Light Checkbox"); }

// 3. The Abstract Factory (The Creator)
public interface IGuiFactory {
  IButton CreateButton();
  ICheckbox CreateCheckbox();
}

// 4. Concrete Factories
public class DarkGuiFactory : IGuiFactory {
  public IButton CreateButton() => new DarkButton();
  public ICheckbox CreateCheckbox() => new DarkCheckbox();
}

public class LightGuiFactory : IGuiFactory {
  public IButton CreateButton() => new LightButton();
  public ICheckbox CreateCheckbox() => new LightCheckbox();
}

// 5. Usage: Consistent families guaranteed
var factory = new DarkGuiFactory();
var btn = factory.CreateButton();
var chk = factory.CreateCheckbox();
// You can't accidentally mix Dark and Light components!</code></pre>
    </div>

    <p class="mb-0">
      <strong>Rule:</strong> Use Abstract Factory when your system needs to be independent of how
      its products are created, composed, and represented, and when it needs to ensure that products
      from different families are used together.
    </p>
  </section>
</template>
