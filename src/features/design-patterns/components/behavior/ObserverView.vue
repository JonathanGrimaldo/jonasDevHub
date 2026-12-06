<template>
  <section>
    <h1 class="h3 mb-3">Observer Pattern</h1>

    <p class="mb-3">
      Define a one-to-many dependency so that when one object changes state, all its dependents are
      notified. It’s the backbone of event-driven systems and decouples publishers from subscribers.
    </p>

    <h3 class="h6 text-uppercase text-muted">Without Observer</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// The "Tight Coupling" nightmare
class StockData {
  public void UpdatePrice(decimal price) {
    _price = price;
    
    // Hardcoded dependencies
    Dashboard.Update(price);
    Logger.Log(price);
    AlertSystem.Notify(price);
  }
  
  // StockData now knows about EVERY UI component.
  // Adding a new component breaks the Open/Closed Principle.
}</code></pre>
    </div>

    <h3 class="h6 text-uppercase text-muted">With Observer</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// 1. The Observer Interface (Contract)
public interface IObserver {
  void Update(string data, decimal newValue);
}

// 2. The Subject (Publisher)
class StockData {
  private List<IObserver> _observers = new List</IObserver>();
  private decimal _price;

  public void Attach(IObserver observer) => _observers.Add(observer);
  
  public void SetPrice(decimal price) {
    _price = price;
    // Notify everyone, no matter who they are
    foreach (var observer in _observers) {
      observer.Update("Stock", _price);
    }
  }
}

// 3. The Observers (Independent components)
class Dashboard : IObserver {
  public void Update(string data, decimal newValue) {
    Console.WriteLine($"Dashboard updated: {newValue}");
  }
}

class Logger : IObserver {
  public void Update(string data, decimal newValue) {
    Console.WriteLine($"Log entry created for: {newValue}");
  }
}</code></pre>
    </div>

    <p class="mb-0">
      <strong>Rule:</strong> Use Observer to avoid a class knowing about specific UI components or
      services. The subject only cares that an object implements the observer interface.
    </p>
  </section>
</template>
