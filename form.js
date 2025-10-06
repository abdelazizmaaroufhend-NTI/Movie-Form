 const actors = [];
    const types = [];

    function addActor() {
      const input = document.getElementById("actorInput");
      const name = input.value.trim();
      if (name && !actors.includes(name)) {
        actors.push(name);
        input.value = '';
        renderTags(actors, "actorsList", "actor");
        updateHiddenInput("actorsHidden", actors);
      }
    }

    function addType() {
      const select = document.getElementById("typeSelect");
      const type = select.value;
      if (type && !types.includes(type)) {
        types.push(type);
        renderTags(types, "typesList", "type");
        updateHiddenInput("typesHidden", types);
      }
    }

    function renderTags(items, containerId, itemType) {
      const container = document.getElementById(containerId);
      container.innerHTML = '';
      items.forEach((item, index) => {
        const tag = document.createElement("div");
        tag.className = "tag";
        tag.innerHTML = `
          ${item} 
          <button onclick="removeItem('${itemType}', ${index})">&times;</button>
        `;
        container.appendChild(tag);
      });
    }

    function removeItem(type, index) {
      if (type === "actor") {
        actors.splice(index, 1);
        renderTags(actors, "actorsList", "actor");
        updateHiddenInput("actorsHidden", actors);
      } else if (type === "type") {
        types.splice(index, 1);
        renderTags(types, "typesList", "type");
        updateHiddenInput("typesHidden", types);
      }
    }

    function updateHiddenInput(inputId, items) {
      document.getElementById(inputId).value = JSON.stringify(items);
    }

    document.getElementById("movieForm").addEventListener("submit", function(e) {
      e.preventDefault();
      const data = {
        title: document.getElementById("title").value,
        year: document.getElementById("year").value,
        actors: actors,
        types: types
      };
      alert("Movie Submitted:\n\n" + JSON.stringify(data, null, 2));
      // Replace alert with actual form submission logic (e.g., fetch/ajax/post)
    });