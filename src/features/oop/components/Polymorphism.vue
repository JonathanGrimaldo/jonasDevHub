<template>
  <section>
    <h1 class="h3 mb-3">Polymorphism</h1>

    <p class="mb-3">
      One interface, many forms. Treat every shape like a <code>Shape</code>, and let each class
      decide how to calculate its own area. You don't need to know what it is — just tell it to
      <em>behave</em>.
    </p>

    <h3 class="h6 text-uppercase text-muted">Without Polymorphism</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// The "If-Else" nightmare
void DrawAllShape(Shape[] shapes) {
  foreach (var shape in shapes) {
    if (shape is Circle) {
      var c = (Circle)shape;
      Console.WriteLine($"Circle area: {Math.PI * c.Radius * c.Radius}");
    } else if (shape is Rectangle) {
      var r = (Rectangle)shape;
      Console.WriteLine($"Rectangle area: {r.Width * r.Height}");
    } else if (shape is Triangle) {
      var t = (Triangle)shape;
      Console.WriteLine($"Triangle area: {t.CalculateArea()}");
    }
    // Every time you add a new shape, you break this method open again.
  }
}</code></pre>
    </div>

    <h3 class="h6 text-uppercase text-muted">With Polymorphism</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// The "Delegate to the object" solution
public abstract class Shape {
  public abstract double Area();
  public abstract void Draw();
}

public class Circle : Shape {
  public double Radius { get; set; }

  public override double Area() => Math.PI * Radius * Radius;

  public override void Draw() {
    Console.WriteLine($"Drawing a circle (radius: {Radius})");
  }
}

public class Rectangle : Shape {
  public double Width { get; set; }
  public double Height { get; set; }

  public override double Area() => Width * Height;

  public override void Draw() {
    Console.WriteLine($"Drawing a rectangle ({Width}x{Height})");
  }
}

// Now this works for ANY shape — even ones you haven't written yet.
void DrawAllShape(Shape[] shapes) {
  foreach (var shape in shapes) {
    shape.Draw();       // Polymorphic call
    Console.WriteLine($"  Area: {shape.Area():F2}");
  }
}</code></pre>
    </div>

    <p class="mb-0">
      <strong>Rule:</strong> If you find yourself writing <code>if</code>/<code>else if</code>
      chains on type, polymorphism is your escape hatch. Push the behavior <em>into</em> the class,
      and the conditional disappears.
    </p>
  </section>
</template>
