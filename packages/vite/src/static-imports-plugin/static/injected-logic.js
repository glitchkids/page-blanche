function send_event(event_name, data) {
  if (event_name === "delete_node") {
    import.meta.hot.send("page_blanche:delete_node", data);
    return;
  }

  if (event_name === "add_node") {
    import.meta.hot.send("page_blanche:add_node", data);
    return;
  }

  console.log("unknown event", event_name);
}

function create_delete_zone() {
  const zone = document.createElement("div");
  zone.innerHTML = "delete";
  zone.setAttribute("id", "delete-zone");
  zone.setAttribute("draggable", "true");

  zone.addEventListener("drop", (event) => {
    event.preventDefault();
    send_event(
      "delete_node",
      JSON.parse(event.dataTransfer.getData("text/plain"))
    );
  });

  zone.addEventListener("dragover", (event) => {
    event.preventDefault();
  });

  return zone;
}

function show_delete_zone() {
  document.getElementById("delete-zone").style.display = "flex";
}

function hide_delete_zone() {
  document.getElementById("delete-zone").style.display = "none";
}

function set_drop_action() {
  document
    .querySelectorAll("[data-page-blanche-identifier]")
    .forEach((item) => {
      item.setAttribute("draggable", "true");

      item.addEventListener("drop", (event) => {
        event.stopImmediatePropagation();

        send_event("add_node", {
          parent_id:
            event.target.attributes["data-page-blanche-identifier"].value,
          file_id: event.target.attributes["data-page-blanche-file-id"].value,
          child: event.dataTransfer.getData("text/plain"),
        });
      });

      item.addEventListener("dragover", (event) => {
        event.preventDefault();
      });

      item.addEventListener("dragstart", (event) => {
        event.stopImmediatePropagation();
        show_delete_zone();
        event.dataTransfer.setData(
          "text/plain",
          JSON.stringify({
            node_id:
              event.target.attributes["data-page-blanche-identifier"].value,
            file_id: event.target.attributes["data-page-blanche-file-id"].value,
          })
        );
      });

      item.addEventListener("dragend", (event) => {
        hide_delete_zone();
      });

      item.addEventListener("mouseenter", (event) => {});

      item.addEventListener("mouseleave", (event) => {});
    });
}

if (import.meta.hot) {
  import.meta.hot.on("vite:afterUpdate", (data) => {
    console.log("vite:afterUpdate", data);
    set_drop_action();
  });
}

if (typeof document !== "undefined") {
  document.body.appendChild(create_delete_zone());
  set_drop_action();
}
