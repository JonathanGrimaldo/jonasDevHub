<template>
  <section>
    <h1 class="h3 mb-3">Abstraction</h1>

    <p class="mb-3">
      Hide the complexity. Expose only what matters. An abstract class is a contract — it says
      <em>what</em> must be done, but leaves the <em>how</em> to whoever implements it.
    </p>

    <h3 class="h6 text-uppercase text-muted">Without Abstraction</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// The "Do it yourself" approach
class PaymentProcessor {
  public void ProcessPayment(decimal amount, string method) {
    if (method == "credit_card") {
      // 50 lines of credit card logic
      // ...
    } else if (method == "paypal") {
      // 50 lines of PayPal logic
      // ...
    } else if (method == "crypto") {
      // 50 lines of crypto logic
      // ...
    }
    // Every new payment method bloats this single class.
  }
}</code></pre>
    </div>

    <h3 class="h6 text-uppercase text-muted">With Abstraction</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// The "Contract-first" approach
public abstract class PaymentMethod {
  public abstract void Pay(decimal amount);
  public abstract bool IsSupported();

  // Shared logic — every子类 gets this for free
  public void LogTransaction(decimal amount) {
    Console.WriteLine($"Transaction: {amount}");
  }
}

// Credit card implementation
public class CreditCardPayment : PaymentMethod {
  public override void Pay(decimal amount) {
    LogTransaction(amount);
    // Specific credit card logic
  }

  public override bool IsSupported() => true;
}

// PayPal implementation
public class PayPalPayment : PaymentMethod {
  public override void Pay(decimal amount) {
    LogTransaction(amount);
    // Specific PayPal logic
  }

  public override bool IsSupported() => true;
}

// Clean, open-closed, and easy to extend
public class PaymentProcessor {
  public void Process(PaymentMethod method, decimal amount) {
    if (method.IsSupported()) {
      method.Pay(amount);
    }
  }
}</code></pre>
    </div>

    <p class="mb-0">
      <strong>Rule:</strong> If a class forces you to think about implementation details you don't
      care about, you're missing an abstraction. Extract the common contract, make it abstract, and
      let the implementers handle the specifics.
    </p>
  </section>
</template>
