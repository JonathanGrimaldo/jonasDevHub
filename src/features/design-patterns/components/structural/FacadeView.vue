<template>
  <section>
    <h1 class="h3 mb-3">Facade Pattern</h1>

    <p class="mb-3">
      Provide a simplified interface to a library, a framework, or any other complex set of classes.
      It hides the complexity and makes the API easier to use. Think of it as a single button that
      starts your entire PC.
    </p>

    <h3 class="h6 text-uppercase text-muted">Without Facade</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// The "Complex Setup" nightmare
class Computer {
  public void Start() {
    // You have to know about all these subsystems
    CPU.Stop();
    Memory.Load(BootLoader.Address);
    Disk.Read(BootSector);
    Interrupts.Disable();
    Kernel.Load();
    Interrupts.Enable();
    Console.WriteLine("Computer is ready.");
  }
}
// If the boot process changes, every client code breaks.</code></pre>
    </div>

    <h3 class="h6 text-uppercase text-muted">With Facade</h3>
    <div class="alert alert-light border mb-3">
      <pre class="mb-0"><code class="language-csharp">// 1. The Complex Subsystems
class CPU {
  public void Stop() => Console.WriteLine("CPU Stopped");
  public void Jump(long address) => Console.WriteLine("CPU Jumped");
}

class Memory {
  public void Load(long address, byte[] data) => Console.WriteLine("Memory Loaded");
}

// 2. The Facade (Simplified Interface)
class ComputerFacade {
  private readonly CPU _cpu;
  private readonly Memory _memory;
  private readonly Disk _disk;

  public ComputerFacade() {
    _cpu = new CPU();
    _memory = new Memory();
    _disk = new Disk();
  }

  public void TurnOn() {
    _cpu.Stop();
    _memory.Load(0x00, _disk.Read(0));
    _cpu.Jump(0x00);
    Console.WriteLine("Computer turned on via Facade.");
  }
}

// 3. Usage: Simple and clean
var computer = new ComputerFacade();
computer.TurnOn(); // One line instead of ten</code></pre>
    </div>

    <p class="mb-0">
      <strong>Rule:</strong> Use the Facade pattern when you need a simplified interface to a
      complex system, or when you want to decouple the subsystems from their clients.
    </p>
  </section>
</template>
