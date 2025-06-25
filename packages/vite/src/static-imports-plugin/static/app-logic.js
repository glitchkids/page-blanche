var current_data;

function create_iframe() {
  const iframe = document.createElement("iframe");
  iframe.src = "http://localhost:5173";
  iframe.width = "900";
  iframe.height = "500";

  document.getElementById("iframe").appendChild(iframe);
}

if (import.meta.hot) {
  create_iframe();
}

if (typeof window !== "undefined") {
  window.addEventListener("message", (event) => {
    if (!event.data?.type && !event.data?.type.includes("page_blanche")) return;

    const data = {
      ...event.data.data,
      ...current_data,
    };

    if (event.data?.type === "page-blanche:delete-node") {
      import.meta.hot.send("page-blanche:delete-node", data);
    } else {
      console.log("unknown event", event.data.type);
    }
  });

  document
    .querySelectorAll("[data-page-blanche-components]")
    .forEach((item) => {
      item.setAttribute("draggable", "true");
      item.setAttribute("class", "components");

      item.addEventListener("dragstart", (event) => {
        event.stopImmediatePropagation();
        event.dataTransfer.setData(
          "text/plain",
          event.target.attributes["data-page-blanche-components"].value
        );
      });
    });
}
