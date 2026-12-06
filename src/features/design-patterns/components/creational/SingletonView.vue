<template>
  <section>
    <h1 class="h3 mb-3">Singleton Pattern</h1>

    <p class="mb-3">
      Ensure a class has only one instance and provide a global point of access to it. It’s like
      having a single source of truth that everyone shares—perfect for configurations, logs, or
      database connections.
    </p>

    <h3 class="h6 text-uppercase text-muted">Without Singleton</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// The "Multiple Instances" problem
class AppConfig {
  public string Theme { get; set; }

  public AppConfig() {
    // Expensive initialization every time!
    LoadFromDatabase();
  }
}

// Every time you new AppConfig(), you create a new object.
// If User A sets Theme = "Dark", User B's new instance doesn't see it.
// You end up with multiple copies of the same data in memory.</code></pre>
    </div>

    <h3 class="h6 text-uppercase text-muted">With Singleton</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// The "One and Only" solution
public class AppConfig {
  // The single instance
  private static AppConfig _instance;
  private static readonly object _lock = new object();

  // Private constructor prevents direct instantiation
  private AppConfig() {
    LoadFromDatabase();
  }

  public static AppConfig GetInstance() {
    // Double-checked locking for thread safety
    if (_instance == null) {
      lock (_lock) {
        if (_instance == null) {
          _instance = new AppConfig();
        }
      }
    }
    return _instance;
  }

  public string Theme { get; set; }

  public void LoadFromDatabase() {
    // Expensive operation, runs only once
    Theme = "Dark";
  }
}

// Usage: Always gets the exact same instance
var config1 = AppConfig.GetInstance();
var config2 = AppConfig.GetInstance();
config1.Theme = "Light";
Console.WriteLine(config2.Theme); // Output: "Light" (Shared state!)</code></pre>
    </div>

    <p class="mb-0">
      <strong>Rule:</strong> Use Singleton when you need exactly one instance of a class to
      coordinate actions across the system. Be careful: Singletons can make testing harder and
      introduce hidden global state.
    </p>
  </section>
</template>
