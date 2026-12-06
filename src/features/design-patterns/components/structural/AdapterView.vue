<template>
  <section>
    <h1 class="h3 mb-3">Adapter Pattern</h1>

    <p class="mb-3">
      Allow incompatible interfaces to work together. It acts as a bridge between two unrelated
      interfaces, converting the interface of a class into another interface the client expects.
    </p>

    <h3 class="h6 text-uppercase text-muted">Without Adapter</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// The "Incompatible API" problem
class ModernPaymentGateway {
  public async Task< bool> PayOnlineAsync(decimal amount) {
    // Complex modern API logic
    return true;
  }
}

class LegacySystem {
  public void ProcessPayment(decimal amount) {
    // Legacy system expects a simple synchronous method
    // It doesn't know async/await or the new API structure
  }
}

// You can't use ModernPaymentGateway with LegacySystem directly.
// The signatures don't match at all.</code></pre>
    </div>

    <h3 class="h6 text-uppercase text-muted">With Adapter</h3>
    <div class="alert alert-light border mb-3">
      <pre
        class="mb-0"
      ><code class="language-csharp">// 1. The Target Interface (What the Legacy System expects)
public interface IPaymentProcessor {
  void ProcessPayment(decimal amount);
}

// 2. The Adaptee (The existing, incompatible class)
class ModernPaymentGateway {
  public async Task< bool> PayOnlineAsync(decimal amount) {
    // Complex modern API logic
    return true;
  }
}

// 3. The Adapter (The Bridge)
class PaymentAdapter : IPaymentProcessor {
  private readonly ModernPaymentGateway _modernGateway;

  public PaymentAdapter(ModernPaymentGateway gateway) {
    _modernGateway = gateway;
  }

  public void ProcessPayment(decimal amount) {
    // Translate the call: Sync -> Async, Simple -> Complex
    var result = _modernGateway.PayOnlineAsync(amount).Result;
    
    if (!result) {
      throw new Exception("Modern payment failed");
    }
  }
}

// 4. Usage: Legacy system stays unchanged
var legacySystem = new LegacySystem();
var adapter = new PaymentAdapter(new ModernPaymentGateway());
legacySystem.ProcessPayment(adapter); // Works seamlessly!</code></pre>
    </div>

    <p class="mb-0">
      <strong>Rule:</strong> Use the Adapter pattern when you want to use an existing class but its
      interface doesn't match what you need. It allows you to work with different libraries without
      rewriting them.
    </p>
  </section>
</template>
