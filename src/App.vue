<script setup>
import { useHead } from "@unhead/vue";

useHead({
  title: "My App",
  meta: [
    { name: "description", content: "This is my app description" },
    { name: "viewport", content: "width=device-width, initial-scale=1" },
    { name: "duplicated-issue", content: "true" },
  ],
});
</script>

<template>
  <header>
    Just look at head in the Elements tab in your devtools and you'll see the
    issue.
  </header>

  You'll see the following.

  <pre>
  &lt;meta name="duplicated-issue" content&gt;
  </pre>

  But it should be:
  <pre>
  &lt;meta name="duplicated-issue" content="true"&gt;
  </pre>
</template>
