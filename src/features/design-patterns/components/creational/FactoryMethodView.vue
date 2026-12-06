<template>
  <section>
    <h1 class="h3 mb-3">Factory Method Pattern</h1>

    <p class="mb-3">
      Define an interface for creating an object, but let subclasses decide which class to
      instantiate. It delegates the responsibility of instantiation to subclasses, keeping your code
      open for extension but closed for modification.
    </p>

    <h3 class="h6 text-uppercase text-muted">Without Factory</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// The "Direct Instantiation" problem
class PaymentProcessor {
  public void ProcessPayment(string type) {
    if (type == "credit") {
      var payment = new CreditCardPayment(); // Tight coupling!
      payment.Pay();
    } else if (type == "paypal") {
      var payment = new PayPalPayment(); // Tight coupling!
      payment.Pay();
    }
    // Adding a new payment method requires changing this class.
    // Violates Open/Closed Principle.
  }
}</code></pre>
    </div>

    <h3 class="h6 text-uppercase text-muted">With Factory Method</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// 1. The Product Interface
public interface IPayment {
  void Pay(decimal amount);
}

// 2. The Concrete Products
public class CreditCardPayment : IPayment {
  public void Pay(decimal amount) => Console.WriteLine($"Paid ${amount} via Credit Card");
}

public class PayPalPayment : IPayment {
  public void Pay(decimal amount) => Console.WriteLine($"Paid ${amount} via PayPal");
}

// 3. The Creator (Factory)
public abstract class PaymentFactory {
  public abstract IPayment CreatePayment();

  public void Process(decimal amount) {
    var payment = CreatePayment(); // Delegated to subclass
    payment.Pay(amount);
  }
}

// 4. Concrete Factories
public class CreditCardFactory : PaymentFactory {
  public override IPayment CreatePayment() => new CreditCardPayment();
}

public class PayPalFactory : PaymentFactory {
  public override IPayment CreatePayment() => new PayPalPayment();
}

// Usage: The client doesn't need to know the concrete class
var factory = new CreditCardFactory();
factory.Process(100m);</code></pre>
    </div>

    <p class="mb-0">
      <strong>Rule:</strong> Use the Factory Method when a class can't anticipate the class of
      objects it must create. It encapsulates the creation logic so that adding new products doesn't
      require changing existing code.
    </p>
  </section>
</template>
