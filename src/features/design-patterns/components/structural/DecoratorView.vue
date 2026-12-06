<template>
  <section>
    <h1 class="h3 mb-3">Decorator Pattern</h1>

    <p class="mb-3">
      Attach additional responsibilities to an object dynamically. It provides a flexible
      alternative to subclassing for extending functionality. Think of it like adding toppings to a
      pizza: the base is a pizza, but you can wrap it in Cheese, then Pepperoni, then Mushrooms.
    </p>

    <h3 class="h6 text-uppercase text-muted">Without Decorator</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// The "Explosion of Subclasses" problem
class Coffee {
  public decimal Cost() => 5.0m;
  public string Description() => "Coffee";
}

class CoffeeWithMilk : Coffee {
  public override decimal Cost() => base.Cost() + 1.0m;
  public override string Description() => base.Description() + ", Milk";
}

class CoffeeWithSugar : Coffee {
  public override decimal Cost() => base.Cost() + 0.5m;
  public override string Description() => base.Description() + ", Sugar";
}

class CoffeeWithMilkAndSugar : Coffee { ... }
// N toppings = N! combinations. Unmanageable.
// Violates Open/Closed Principle.</code></pre>
    </div>

    <h3 class="h6 text-uppercase text-muted">With Decorator</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// 1. The Component Interface
public interface ICoffee {
  decimal Cost();
  string Description();
}

// 2. The Concrete Component (Base Object)
class SimpleCoffee : ICoffee {
  public decimal Cost() => 5.0m;
  public string Description() => "Simple Coffee";
}

// 3. The Decorator Base Class
public abstract class CoffeeDecorator : ICoffee {
  protected readonly ICoffee _decoratedCoffee;

  public CoffeeDecorator(ICoffee coffee) {
    _decoratedCoffee = coffee;
  }

  public virtual decimal Cost() => _decoratedCoffee.Cost();
  public virtual string Description() => _decoratedCoffee.Description();
}

// 4. Concrete Decorators (The Add-ons)
class MilkDecorator : CoffeeDecorator {
  public MilkDecorator(ICoffee coffee) : base(coffee) {}

  public override decimal Cost() => base.Cost() + 1.0m;
  public override string Description() => base.Description() + ", Milk";
}

class SugarDecorator : CoffeeDecorator {
  public SugarDecorator(ICoffee coffee) : base(coffee) {}

  public override decimal Cost() => base.Cost() + 0.5m;
  public override string Description() => base.Description() + ", Sugar";
}

// Usage: Dynamic, flexible, no new subclasses needed
ICoffee myCoffee = new SimpleCoffee();
myCoffee = new MilkDecorator(myCoffee);
myCoffee = new SugarDecorator(myCoffee);

Console.WriteLine(myCoffee.Cost()); // 6.5
Console.WriteLine(myCoffee.Description()); // "Simple Coffee, Milk, Sugar"</code></pre>
    </div>

    <p class="mb-0">
      <strong>Rule:</strong> Use the Decorator pattern when you need to add responsibilities to
      objects individually without affecting other objects of the same class. It’s perfect for
      adding optional features (like logging, compression, or encryption) at runtime.
    </p>
  </section>
</template>
