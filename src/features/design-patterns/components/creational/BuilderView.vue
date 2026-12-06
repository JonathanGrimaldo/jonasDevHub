<template>
  <section>
    <h1 class="h3 mb-3">Builder Pattern</h1>

    <p class="mb-3">
      Separate the construction of a complex object from its representation. Let the same
      construction process create different representations. It’s the antidote to the "Telescoping
      Constructor" anti-pattern.
    </p>

    <h3 class="h6 text-uppercase text-muted">Without Builder</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// The "Telescoping Constructor" nightmare
class Pizza {
  public string Dough { get; }
  public string Sauce { get; }
  public List< string> Toppings { get; }

  // Do we need 10 different constructors?
  public Pizza(string dough) { ... }
  public Pizza(string dough, string sauce) { ... }
  public Pizza(string dough, string sauce, List< string> toppings) { ... }
  
  // What if we only want to set Toppings? We have to pass nulls!
  var p = new Pizza(null, null, new List< string> { "Cheese" });
  // This is hard to read and hard to maintain.
}</code></pre>
    </div>

    <h3 class="h6 text-uppercase text-muted">With Builder</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// The "Step-by-Step" solution
class Pizza {
  public string Dough { get; }
  public string Sauce { get; }
  public List< string> Toppings { get; }

  private Pizza(PizzaBuilder builder) {
    Dough = builder.Dough;
    Sauce = builder.Sauce;
    Toppings = builder.Toppings;
  }
}

class PizzaBuilder {
  public string Dough { get; set; }
  public string Sauce { get; set; }
  public List< string> Toppings { get; } = new List< string>();

  public PizzaBuilder AddTopping(string topping) {
    Toppings.Add(topping);
    return this; // Enables chaining
  }

  public Pizza Build() {
    return new Pizza(this);
  }
}

// Usage: Readable, flexible, and chainable
var pizza = new PizzaBuilder()
    .Dough = "Thin"
    .Sauce = "Marinara"
    .AddTopping("Pepperoni")
    .AddTopping("Mushrooms")
    .Build();</code></pre>
    </div>

    <p class="mb-0">
      <strong>Rule:</strong> Use the Builder pattern when an object needs to support different
      representations (like HTML vs. XML) or when the constructor signature would otherwise become
      unmanageable.
    </p>
  </section>
</template>
