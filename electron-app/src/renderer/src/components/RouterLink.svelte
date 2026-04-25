<script lang="ts">
  const {
    to,
    children,
    class: className
  } = $props<{
    to: string
    children?: any
    class?: string
  }>()
</script>

<a href="#{to}" data-preload={to} class={className || 'text-blue-500 hover:underline'}>
  {@render children?.()}
</a>
