<template>
  <section>
    <h1 class="h3 mb-3">Inheritance</h1>

    <p class="mb-3">
      Build family trees for your classes. Let the children share the DNA of their parents, while
      keeping their own unique traits. Don't repeat what's already working.
    </p>

    <h3 class="h6 text-uppercase text-muted">Without Inheritance</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// The "Copy-Paste" nightmare
class Car {
  public string Brand { get; set; }
  public string Model { get; set; }
  public void StartEngine() { /* ... */ }
}

class Truck {
  public string Brand { get; set; }   // Duplicate!
  public string Model { get; set; }   // Duplicate!
  public void StartEngine() { /* ... */ } // Duplicate!
  public bool HasTrailer { get; set; }
}

class Motorcycle {
  public string Brand { get; set; }   // Duplicate!
  public string Model { get; set; }   // Duplicate!
  public void StartEngine() { /* ... */ } // Duplicate!
  public bool HasSidecar { get; set; }
}</code></pre>
    </div>

    <h3 class="h6 text-uppercase text-muted">With Inheritance</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// The "Family Tree" solution
public class Vehicle {
  public string Brand { get; set; }
  public string Model { get; set; }

  public virtual void StartEngine() {
    Console.WriteLine("The engine is starting...");
  }
}

// Car inherits everything from Vehicle + adds its own
public class Car : Vehicle {
  public int NumberOfDoors { get; set; }

  public override void StartEngine() {
    Console.WriteLine("The car engine roars to life!");
  }
}

// Truck inherits everything from Vehicle + adds its own
public class Truck : Vehicle {
  public double MaxPayloadKg { get; set; }

  public override void StartEngine() {
    Console.WriteLine("The truck engine rumbles...");
  }
}</code></pre>
    </div>

    <p class="mb-0">
      <strong>Rule:</strong> Use <em>is-a</em> to decide if you should inherit. "A Car
      <strong>is a</strong> Vehicle" — yes. "A Car <strong>is a</strong> Wheel" — no. If the
      relationship doesn't pass the <code>:is-a</code> test, inheritance is probably the wrong tool.
    </p>
  </section>
</template>
