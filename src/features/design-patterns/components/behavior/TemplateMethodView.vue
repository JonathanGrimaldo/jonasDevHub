<template>
  <section>
    <h1 class="h3 mb-3">Template Method Pattern</h1>

    <p class="mb-3">
      Define the skeleton of an algorithm in a base class, allowing subclasses to override specific
      steps without changing the overall structure. It's all about "Don't Repeat Yourself" when the
      flow is always the same.
    </p>

    <h3 class="h6 text-uppercase text-muted">Without Template Method</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// The "Copy-Paste" nightmare
class HtmlReport {
  public void Generate() {
    Console.WriteLine("--- Start Report ---");
    Console.WriteLine("<html><body>");
    // ... specific content for HTML ...
    Console.WriteLine("</body></html>");
    Console.WriteLine("--- End Report ---");
  }
}

class PdfReport {
  public void Generate() {
    Console.WriteLine("--- Start Report ---"); // Duplicate!
    Console.WriteLine("PDF Content Here");
    Console.WriteLine("--- End Report ---");   // Duplicate!
  }
}
// If you want to change the "Start" message, you have to find every report type.</code></pre>
    </div>

    <h3 class="h6 text-uppercase text-muted">With Template Method</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// 1. The Base Class (The Skeleton)
public abstract class Report {
  // The Template Method: Sealed to prevent changing the flow
  public final void Generate() {
    Console.WriteLine("--- Start Report ---");
    BuildContent(); // Override this
    Console.WriteLine("--- End Report ---");
  }

  // The "Hook": Subclasses must implement this
  protected abstract void BuildContent();
}

// 2. The Concrete Implementations
public class HtmlReport : Report {
  protected override void BuildContent() {
    Console.WriteLine("<html>HTML Content</html>");
  }
}

public class PdfReport : Report {
  protected override void BuildContent() {
    Console.WriteLine("PDF Content Here");
  }
}
// Now the structure is guaranteed, and content is flexible.</code></pre>
    </div>

    <p class="mb-0">
      <strong>Rule:</strong> Use Template Method when multiple classes share the same high-level
      algorithm but differ in one or more steps.
    </p>
  </section>
</template>
