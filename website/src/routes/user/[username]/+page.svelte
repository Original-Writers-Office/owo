<script>
    let { data } = $props()
    console.log(data)
</script>
<main class="flex flex-col mx-auto">
    <h1>{data.params?.username}</h1>
</main>