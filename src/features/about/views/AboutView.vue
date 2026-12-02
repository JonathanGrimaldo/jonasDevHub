<template>
  <div class="container py-5">
    <RouterLink to="/" class="btn btn-sm btn-outline-secondary mb-4"> Back </RouterLink>
    <h1 class="display-5 mb-4">About</h1>

    <div class="row">
      <div class="col-md-8">
        <p class="lead">
          I'm a developer focused on software design and clean architecture. This blog is where I
          document the principles and patterns I use every day, with examples and diagrams.
        </p>
        <p>
          The goal is simple: make these concepts accessible, practical, and backed by real code —
          not just theory.
        </p>

        <h2 class="h5 mt-4">What you'll find here</h2>
        <ul>
          <li>
            <strong>Principles</strong> — SOLID, KISS, DRY, YAGNI explained with code examples.
          </li>
          <li>
            <strong>Architecture</strong> — Layered designs, patterns, and how to structure
            projects.
          </li>
          <li><strong>Opinions</strong> — When a pattern is overkill and when it's not.</li>
        </ul>
      </div>

      <div class="col-md-4">
        <img alt="photo" width="300" height="300" class="img-fluid rounded shadow-sm" />
      </div>
    </div>
  </div>
</template>
