import { initializeApp } from "../script.js";
import { StorageAPI } from "../utils/storage.js";
import { ListExport } from "../utils/listExport.js";
import { Content } from "../models/Content.js";

const LIBRARY_STORAGE_KEY = "mlb:biblioteca:listaPersonal";

StorageAPI.eliminar(LIBRARY_STORAGE_KEY);

initializeApp({
  loadCatalog: async () => [
    {
      id: "interstellar",
      title: "Interstellar",
      type: "Película",
      year: 2014,
      genres: ["Ciencia ficción"],
      initialStatus: "pending",
      description:
        "Un grupo de exploradores busca un nuevo hogar para la humanidad más allá de las estrellas.",
      extra: "Duración: 169 minutos",
      image: "assets/images/interestellar-2.jpeg",
      imageAlt: "Paisaje montañoso de la película Interstellar",
    },
    {
      id: "el-viaje-de-chihiro",
      title: "El viaje de Chihiro",
      type: "Película",
      year: 2001,
      genres: ["Animación y fantasía"],
      initialStatus: "watched",
      description:
        "Chihiro entra en un mundo de espíritus y debe encontrar el valor para recuperar a sus padres.",
      extra: "Duración: 125 minutos",
      image: "assets/images/chihiro.jpeg",
      imageAlt:
        "Chihiro frente a los edificios iluminados del mundo de los espíritus",
    },
    {
      id: "dark",
      title: "Dark",
      type: "Serie",
      year: 2017,
      genres: ["Misterio y ciencia ficción"],
      initialStatus: "pending",
      description:
        "Cuatro familias buscan respuestas cuando la desaparición de un niño revela un misterio temporal.",
      extra: "Temporadas: 3",
      image: "assets/images/dark.jpeg",
      imageAlt:
        "Paisaje de una ciudad nocturna para representar una serie de misterio",
    },
  ],
});

function dispatch(element, type) {
  element.dispatchEvent(new Event(type, { bubbles: true }));
}

function getFavoriteButton(titleId) {
  return document.querySelector(
    `[data-action="toggle-favorite"][data-title-id="${titleId}"]`,
  );
}

describe("Interfaz de catálogo y biblioteca", function () {
  afterEach(function () {
    const form = document.getElementById("search-form");
    if (form) {
      form.reset();
      dispatch(form.elements.query, "input");
    }
  });

  it("inicializa el catálogo, la biblioteca y su persistencia usando el DOM", function () {
    expect(document.querySelectorAll(".catalog-grid article").length).toBe(3);
    expect(
      document.querySelectorAll("#featured-carousel .carousel-item").length,
    ).toBe(3);
    expect(document.querySelector("#featured-carousel").textContent).toContain(
      "El viaje de Chihiro",
    );
    expect(
      document.querySelector("#pending-items article").textContent,
    ).toContain("Interstellar");
    expect(
      document.querySelector("#watched-items article").textContent,
    ).toContain("El viaje de Chihiro");
    expect(JSON.parse(localStorage.getItem(LIBRARY_STORAGE_KEY)).length).toBe(
      3,
    );
    expect(document.getElementById("search-feedback").textContent).toBe(
      "Mostrando todo el catálogo.",
    );
  });

  it("prioriza la imagen LCP y difiere las imágenes fuera del primer pantallazo", function () {
    const carouselImages = document.querySelectorAll(
      "#featured-carousel .featured-slide-image",
    );
    const catalogImages = document.querySelectorAll(".catalog-card img");

    expect(carouselImages[0].getAttribute("fetchpriority")).toBe("high");
    expect(carouselImages[0].loading).toBe("eager");
    expect(carouselImages[0].decoding).toBe("async");
    expect(carouselImages[0].width).toBe(640);
    expect(carouselImages[0].height).toBe(360);

    expect(carouselImages[1].loading).toBe("lazy");
    expect(carouselImages[1].decoding).toBe("async");
    expect(catalogImages[0].loading).toBe("lazy");
    expect(catalogImages[0].decoding).toBe("async");
    expect(catalogImages[0].width).toBe(640);
    expect(catalogImages[0].height).toBe(400);
  });

  it("RC37: los controles Prev/Next del carrusel avanzan y retroceden de forma circular", function () {
    const items = [
      ...document.querySelectorAll("#featured-carousel .carousel-item"),
    ];
    const prev = document.querySelector(
      '#featured-carousel [data-bs-slide="prev"]',
    );
    const next = document.querySelector(
      '#featured-carousel [data-bs-slide="next"]',
    );
    const activeIndex = () =>
      items.findIndex((item) => item.classList.contains("active"));

    expect(items.length).toBe(3);
    expect(activeIndex()).toBe(0);

    next.click();
    expect(activeIndex()).toBe(1);
    next.click();
    expect(activeIndex()).toBe(2);
    next.click();
    expect(activeIndex()).toBe(0);

    prev.click();
    expect(activeIndex()).toBe(2);
    prev.click();
    expect(activeIndex()).toBe(1);
    prev.click();
    expect(activeIndex()).toBe(0);

    expect(
      document.querySelectorAll("#featured-carousel .carousel-item.active")
        .length,
    ).toBe(1);
  });

  it("RC37: los íconos Prev/Next del carrusel y del menú móvil dibujan un SVG visible", async function () {
    const cssFiles = [
      "css/bootstrap-overrides.css",
      "css/bootstrap-compatible.css",
    ];
    const sheets = await Promise.all(
      cssFiles.map(async (file) => {
        const response = await fetch(file);
        expect(response.ok).withContext(file).toBeTrue();
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(await response.text());
        return sheet;
      }),
    );

    const host = document.createElement("div");
    host.style.cssText = "position:absolute;left:-9999px;top:0;";
    document.body.append(host);
    const root = host.attachShadow({ mode: "open" });
    root.adoptedStyleSheets = sheets;
    root.innerHTML = `
      <div class="carousel featured-carousel">
        <button class="carousel-control-prev" type="button">
          <span class="carousel-control-prev-icon"></span>
        </button>
        <button class="carousel-control-next" type="button">
          <span class="carousel-control-next-icon"></span>
        </button>
      </div>
      <nav id="main-navbar">
        <button class="navbar-toggler" type="button">
          <span class="navbar-toggler-icon"></span>
        </button>
      </nav>`;

    try {
      ["prev", "next"].forEach((direction) => {
        const icon = root.querySelector(`.carousel-control-${direction}-icon`);
        const style = getComputedStyle(icon);

        expect(style.backgroundImage)
          .withContext(direction)
          .toContain("data:image/svg+xml");
        expect(style.backgroundRepeat).withContext(direction).toBe("no-repeat");
        expect(style.width).withContext(direction).toBe("32px");
        expect(style.height).withContext(direction).toBe("32px");
        expect(style.filter).withContext(direction).toContain("drop-shadow");
        expect(
          getComputedStyle(icon.parentElement).opacity,
        ).withContext(direction).toBe("1");
      });

      const togglerIcon = getComputedStyle(
        root.querySelector(".navbar-toggler-icon"),
      );
      expect(togglerIcon.backgroundImage).toContain("data:image/svg+xml");
      expect(togglerIcon.backgroundRepeat).toBe("no-repeat");
      expect(togglerIcon.filter).toContain("invert");
    } finally {
      host.remove();
    }
  });

  it("genera las opciones únicas de tipo y género ordenadas desde el catálogo", function () {
    const options = [...document.getElementById("search-filter").options];

    expect(options.map((option) => option.value)).toEqual([
      "",
      "Animación y fantasía",
      "Ciencia ficción",
      "Misterio y ciencia ficción",
      "Película",
      "Serie",
    ]);
  });

  it("actualiza los resultados al buscar y filtrar desde el formulario", function () {
    const query = document.getElementById("search-query");
    const filter = document.getElementById("search-filter");
    query.value = "chihiro";
    dispatch(query, "input");

    expect(document.querySelectorAll(".catalog-grid article").length).toBe(1);
    expect(document.querySelector(".catalog-grid").textContent).toContain(
      "El viaje de Chihiro",
    );

    query.value = "";
    filter.value = "Serie";
    dispatch(filter, "change");
    expect(document.querySelectorAll(".catalog-grid article").length).toBe(1);
    expect(document.querySelector(".catalog-grid").textContent).toContain(
      "Dark",
    );

    query.value = "sin coincidencias";
    dispatch(query, "input");
    expect(document.querySelectorAll(".catalog-grid article").length).toBe(0);
    expect(document.getElementById("search-feedback").textContent).toContain(
      "No se encontraron contenidos",
    );
  });

  it("cancela el submit del formulario y actualiza los resultados del catálogo", function () {
    const form = document.getElementById("search-form");
    form.elements.query.value = "chihiro";

    const event = new Event("submit", { bubbles: true, cancelable: true });
    form.dispatchEvent(event);

    expect(event.defaultPrevented).toBeTrue();
    expect(document.querySelectorAll(".catalog-grid article").length).toBe(1);
    expect(document.querySelector(".catalog-grid").textContent).toContain(
      "El viaje de Chihiro",
    );
    expect(document.getElementById("search-feedback").textContent).toBe(
      "1 contenido encontrado.",
    );
  });

  it("alterna favoritos en el modelo, la interfaz y localStorage", function () {
    const button = getFavoriteButton("interstellar");
    button.click();
    const updatedButton = getFavoriteButton("interstellar");

    expect(updatedButton.getAttribute("aria-pressed")).toBe("true");
    expect(updatedButton.textContent).toBe("Quitar de Mi Lista");
    expect(
      JSON.parse(localStorage.getItem(LIBRARY_STORAGE_KEY)).find(
        (entry) => entry.titleId === "interstellar",
      ).isFavorite,
    ).toBeTrue();

    updatedButton.click();
    const restoredButton = getFavoriteButton("interstellar");
    expect(restoredButton.getAttribute("aria-pressed")).toBe("false");
    expect(restoredButton.textContent).toBe("Agregar a Mi Lista");
  });

  it("notifica explícitamente al agregar y quitar títulos de Favoritos", function () {
    const button = getFavoriteButton("interstellar");
    const feedback = document.getElementById("library-feedback");

    button.click();
    expect(feedback.textContent).toBe("Interstellar se agregó a Favoritos.");

    getFavoriteButton("interstellar").click();
    expect(feedback.textContent).toBe("Interstellar se quitó de Favoritos.");
  });

  it("filtra Mi Lista y muestra explícitamente los contenidos favoritos", function () {
    getFavoriteButton("interstellar").click();
    const favoritesFilter = document.querySelector(
      '[data-list-filter="favorites"]',
    );
    favoritesFilter.click();

    expect(favoritesFilter.getAttribute("aria-pressed")).toBe("true");
    expect(document.querySelectorAll("#my-list-items article").length).toBe(1);
    expect(document.getElementById("my-list-items").textContent).toContain(
      "Interstellar",
    );
    expect(document.getElementById("my-list-items").textContent).toContain(
      "Favorita",
    );

    document.querySelector('[data-list-filter="all"]').click();
    getFavoriteButton("interstellar").click();
  });

  it("actualiza el estado desde el control y mueve la tarjeta entre secciones", function () {
    const select = document.querySelector(
      '[data-action="update-status"][data-title-id="interstellar"]',
    );
    select.value = "watched";
    dispatch(select, "change");

    expect(document.querySelector("#watched-items").textContent).toContain(
      "Interstellar",
    );
    expect(document.querySelector("#pending-items").textContent).not.toContain(
      "Interstellar",
    );

    const updatedSelect = document.querySelector(
      '[data-action="update-status"][data-title-id="interstellar"]',
    );
    updatedSelect.value = "pending";
    dispatch(updatedSelect, "change");
    expect(document.querySelector("#pending-items").textContent).toContain(
      "Interstellar",
    );
  });

  it("previsualiza y guarda calificaciones válidas para contenidos vistos", function () {
    const input = document.querySelector(
      '[data-action="rate-content"][data-title-id="el-viaje-de-chihiro"]',
    );
    input.value = "4";
    dispatch(input, "input");
    expect(
      document.getElementById("rating-el-viaje-de-chihiro-value").textContent,
    ).toBe("4");

    dispatch(input, "change");
    expect(
      document.getElementById("rating-el-viaje-de-chihiro-feedback")
        .textContent,
    ).toBe("Calificación guardada.");
    expect(
      JSON.parse(localStorage.getItem(LIBRARY_STORAGE_KEY)).find(
        (entry) => entry.titleId === "el-viaje-de-chihiro",
      ).rating,
    ).toBe(4);
  });

  it("prepara una exportación de favoritos como texto y la limpia al cambiar la lista", function () {
    getFavoriteButton("dark").click();
    document.getElementById("share-format").value = "texto";
    document.querySelector('[data-action="share-list"]').click();

    const output = document.getElementById("share-output");
    expect(output.hidden).toBeFalse();
    expect(output.value).toBe("Dark (2017)");
    expect(document.getElementById("share-feedback").textContent).toContain(
      "Lista preparada",
    );

    getFavoriteButton("dark").click();
    expect(output.hidden).toBeTrue();
    expect(output.value).toBe("");
  });

  it("comparte desde el acceso de navegación y selecciona la alternativa de copia", function () {
    getFavoriteButton("dark").click();
    document.getElementById("navbar-share").click();

    const output = document.getElementById("share-output");
    expect(output.hidden).toBeFalse();
    expect(output.value).toBe("Dark (2017)");
    expect(document.getElementById("share-feedback").textContent).toContain(
      "Lista preparada",
    );
    getFavoriteButton("dark").click();
  });

  it("oculta el feedback de búsqueda después de su ciclo visible", function () {
    jasmine.clock().install();
    try {
      const query = document.getElementById("search-query");
      query.value = "dark";
      dispatch(query, "input");
      const feedback = document.getElementById("search-feedback");
      expect(feedback.hidden).toBeFalse();

      jasmine.clock().tick(4001);
      expect(feedback.hidden).toBeTrue();
      expect(feedback.textContent).toBe("");
    } finally {
      jasmine.clock().uninstall();
    }
  });

  it("formatea favoritos como texto o enlace desde el servicio de exportación", function () {
    const favorite = new Content(
      "dark",
      "Dark",
      "Serie",
      2017,
      ["Misterio"],
      "pending",
    );

    expect(ListExport.format([favorite], "texto")).toBe("Dark (2017)");
    expect(
      ListExport.format([favorite], "enlace", "https://example.test/"),
    ).toBe("https://example.test/?lista=dark");
    expect(() => ListExport.format([favorite], "csv")).toThrowError(RangeError);
  });

  it("revierte el cambio visual si la persistencia falla y muestra el error en el DOM", function () {
    spyOn(StorageAPI, "guardar").and.returnValue(false);
    const button = getFavoriteButton("dark");
    button.click();

    expect(button.getAttribute("aria-pressed")).toBe("false");
    expect(document.getElementById("library-feedback").textContent).toContain(
      "La biblioteca anterior fue restaurada",
    );
  });
});
