<h1>Home</h1>

<button
  onclick={async () => {
    const result = await window.api.vrcsl.connect();
    if (result.success) {
      console.log("Connected successfully");
    } else {
      console.error("Connection failed:", result.error);
    }
  }}>Connect</button
>
