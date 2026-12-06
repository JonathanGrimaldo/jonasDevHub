import { defineAsyncComponent } from 'vue'

export const designPatternsData = [
  {
    name: 'Strategy',
    description:
      'Defines a family of algorithms, encapsulates each one, and makes them interchangeable.',
    route: '/design-patterns/behavioral/strategy',
    category: 'behavioral',
    component: defineAsyncComponent(() => import('../components/behavior/StrategyView.vue')),
  },
  {
    name: 'Observer',
    description:
      'Defines a one-to-many dependency between objects so that when one object changes state, all its dependents are notified.',
    route: '/design-patterns/behavioral/observer',
    category: 'behavioral',
    component: defineAsyncComponent(() => import('../components/behavior/ObserverView.vue')),
  },
  {
    name: 'Template Method',
    description:
      'Defines the skeleton of an algorithm in an operation, deferring some steps to subclasses.',
    route: '/design-patterns/behavioral/template-method',
    category: 'behavioral',
    component: defineAsyncComponent(() => import('../components/behavior/TemplateMethodView.vue')),
  },
  {
    name: 'Factory Method',
    description:
      'Defines an interface for creating an object, but lets subclasses decide which class to instantiate.',
    route: '/design-patterns/creational/factory-method',
    category: 'creational',
    component: defineAsyncComponent(() => import('../components/creational/FactoryMethodView.vue')),
  },
  {
    name: 'Abstract Factory',
    description:
      'Provides an interface for creating families of related or dependent objects without specifying their concrete classes.',
    route: '/design-patterns/creational/abstract-factory',
    category: 'creational',
    component: defineAsyncComponent(
      () => import('../components/creational/AbstractFactoryView.vue'),
    ),
  },
  {
    name: 'Builder',
    description:
      'Separates the construction of a complex object from its representation so that the same construction process can create different representations.',
    route: '/design-patterns/creational/builder',
    category: 'creational',
    component: defineAsyncComponent(() => import('../components/creational/BuilderView.vue')),
  },
  {
    name: 'Singleton',
    description:
      'Ensures a class has only one instance and provides a global point of access to it.',
    route: '/design-patterns/creational/singleton',
    category: 'creational',
    component: defineAsyncComponent(() => import('../components/creational/SingletonView.vue')),
  },
  {
    name: 'Adapter',
    description:
      "Allows classes to work together that otherwise couldn't because of incompatible interfaces.",
    route: '/design-patterns/structural/adapter',
    category: 'structural',
    component: defineAsyncComponent(() => import('../components/structural/AdapterView.vue')),
  },
  {
    name: 'Decorator',
    description:
      'Allows behavior to be added to individual objects dynamically without affecting other objects of the same class.',
    route: '/design-patterns/structural/decorator',
    category: 'structural',
    component: defineAsyncComponent(() => import('../components/structural/DecoratorView.vue')),
  },
  {
    name: 'Facade',
    description: 'Provides a simplified interface to a complex subsystem.',
    route: '/design-patterns/structural/facade',
    category: 'structural',
    component: defineAsyncComponent(() => import('../components/structural/FacadeView.vue')),
  },
  {
    name: 'Bridge',
    description:
      'Separates an abstraction from its implementation so that the two can vary independently.',
    route: '/design-patterns/structural/bridge',
    category: 'structural',
    component: defineAsyncComponent(() => import('../components/structural/BridgeView.vue')),
  },
]
