<template>
  <section>
    <h1 class="h3 mb-3">Strategy Pattern</h1>

    <p class="mb-3">
      Define a family of algorithms and swap them at runtime. Instead of a massive
      <code>if/else</code> block, delegate the behavior to a separate object.
    </p>

    <h3 class="h6 text-uppercase text-muted">Without Strategy</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// The "Spaghetti" approach
class GameCharacter {
  public void Attack(string mode) {
    if (mode == "normal") {
      Console.WriteLine("Swings sword.");
    } else if (mode == "fire") {
      Console.WriteLine("Breathes fire.");
    } else if (mode == "ice") {
      Console.WriteLine("Freezes enemy.");
    }
    // Adding a new mode requires modifying this class.
    // Violates Open/Closed Principle.
  }
}</code></pre>
    </div>

    <h3 class="h6 text-uppercase text-muted">With Strategy</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// 1. The Contract
public interface IAttackStrategy {
  void Execute();
}

// 2. The Strategies (Algorithms)
public class SwordAttack : IAttackStrategy {
  public void Execute() => Console.WriteLine("Swings sword.");
}

public class FireAttack : IAttackStrategy {
  public void Execute() => Console.WriteLine("Breathes fire.");
}

// 3. The Context (Uses the strategy)
class GameCharacter {
  private IAttackStrategy _strategy;

  public void SetStrategy(IAttackStrategy strategy) {
    _strategy = strategy;
  }

  public void PerformAttack() {
    if (_strategy != null) {
      _strategy.Execute();
    }
  }
}</code></pre>
    </div>

    <p class="mb-0">
      <strong>Rule:</strong> If you find yourself using <code>if</code>/<code>else</code> or
      <code>switch</code> statements to change behavior based on state, encapsulate each behavior in
      its own class and use the Strategy pattern.
    </p>
  </section>
</template>
