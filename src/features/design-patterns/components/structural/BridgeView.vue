<template>
  <section>
    <h1 class="h3 mb-3">Bridge Pattern</h1>

    <p class="mb-3">
      Decouple an abstraction from its implementation so that the two can vary independently. It
      prevents a "class explosion" where every combination of shape and color requires a new class.
    </p>

    <h3 class="h6 text-uppercase text-muted">Without Bridge</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// The "Class Explosion" nightmare
// If you add a new Shape or a new Color, you must create a new class.
class RedCircle { public void Draw() { ... } }
class BlueCircle { public void Draw() { ... } }
class RedSquare { public void Draw() { ... } }
class BlueSquare { public void Draw() { ... } }

// 2 Shapes x 2 Colors = 4 Classes.
// 10 Shapes x 10 Colors = 100 Classes!
// This violates the Open/Closed Principle.</code></pre>
    </div>

    <h3 class="h6 text-uppercase text-muted">With Bridge</h3>
    <div class="alert alert-light border mb-3">
      <pre
        class="mb-0"
      ><code class="language-csharp">// 1. The Implementation Interface (The "Bridge")
public interface IColor {
  string ApplyColor();
}

public class RedColor : IColor {
  public string ApplyColor() => "Red";
}

public class BlueColor : IColor {
  public string ApplyColor() => "Blue";
}

// 2. The Abstraction (Uses the Implementation)
public abstract class Shape {
  protected readonly IColor _color;

  protected Shape(IColor color) {
    _color = color;
  }

  public abstract string Draw();
}

// 3. Refined Abstractions
class Circle : Shape {
  public Circle(IColor color) : base(color) {}

  public override string Draw() {
    return $"Drawing a Circle in {_color.ApplyColor()}";
  }
}

class Square : Shape {
  public Square(IColor color) : base(color) {}

  public override string Draw() {
    return $"Drawing a Square in {_color.ApplyColor()}";
  }
}

// 4. Usage: Independent variations
Shape redCircle = new Circle(new RedColor());
Shape blueSquare = new Square(new BlueColor());

Console.WriteLine(redCircle.Draw());
Console.WriteLine(blueSquare.Draw());
// Now you can mix any Shape with any Color without new classes.</code></pre>
    </div>

    <p class="mb-0">
      <strong>Rule:</strong> Use the Bridge pattern when you need to avoid a permanent binding
      between an abstraction and its implementation, or when both the abstraction and its
      implementations should be extensible by subclassing.
    </p>
  </section>
</template>
