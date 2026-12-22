<script lang="ts">
	import { getRouterData } from "#lib/service.server.ts";

	const currentTime = new Date().toLocaleTimeString('sv-SE', {
		timeStyle: 'short'
	});

	const routerData = $state(getRouterData());
</script>

<ul>
	<li>{currentTime}</li>
</ul>
