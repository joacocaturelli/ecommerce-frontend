import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
// Fotos de Unsplash; los autores están en los créditos del README
import trenchPhoto from "../../assets/portada/gabardina.webp";
import redDressPhoto from "../../assets/portada/vestido-rojo.webp";
import shirtPhoto from "../../assets/portada/camisa.webp";
import coatPhoto from "../../assets/portada/abrigo.webp";
import floralDressPhoto from "../../assets/portada/vestido-floral.webp";
import bagPhoto from "../../assets/portada/bolso.webp";
import styles from "./HeroCarousel.module.css";

const SECONDS_PER_SLIDE = 5;

// productName: la prenda del catálogo que se parece a la de la foto
const SLIDES = [
  {
    photo: trenchPhoto,
    alt: "Mujer con gabardina y sombrero beige",
    productName: "Gabardina beige",
  },
  {
    photo: redDressPhoto,
    alt: "Mujer con vestido rojo entre rocas",
    productName: "Vestido midi rojo",
  },
  {
    photo: shirtPhoto,
    alt: "Hombre con camisa celeste y pantalón blanco",
    productName: "Camisa Oxford celeste",
  },
  {
    photo: coatPhoto,
    alt: "Mujer con abrigo gris de espiga en el campo",
    productName: "Abrigo de espiga gris",
  },
  {
    photo: floralDressPhoto,
    alt: "Mujer con vestido de flores en un prado",
    productName: "Vestido midi floral",
  },
  {
    photo: bagPhoto,
    alt: "Mujer con un bolso de mano marrón",
    productName: "Bolso de mano marrón",
  },
];

function HeroCarousel({ products }) {
  const [current, setCurrent] = useState(0);

  // Quien pide menos movimiento en su sistema empieza con el carrusel parado
  const [playing, setPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  // En espera mientras se usa: con el ratón encima o navegando con el teclado
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  // Las demás fotos se piden cuando ya se ve la primera
  const [firstLoaded, setFirstLoaded] = useState(false);

  const rotating = playing && !hovered && !focused;

  useEffect(() => {
    if (!rotating) return;

    const timer = setTimeout(
      () => setCurrent((current + 1) % SLIDES.length),
      SECONDS_PER_SLIDE * 1000,
    );

    return () => clearTimeout(timer);
  }, [rotating, current]);

  return (
    <div
      className={styles.carousel}
      role="group"
      aria-roledescription="carrusel"
      aria-label="Prendas destacadas"
      // En táctil no hay "ratón encima": se quedaría parado tras tocarlo
      onPointerEnter={(event) => setHovered(event.pointerType === "mouse")}
      onPointerLeave={() => setHovered(false)}
      onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
    >
      <div className={styles.frame}>
        {SLIDES.map(({ photo, alt, productName }, index) => {
          const product = products.find(({ name }) => name === productName);

          return (
            <div
              key={productName}
              className={`${styles.slide} ${index === current ? styles.visible : ""}`}
              // Sin esto, el foco puede caer en la foto que se está yendo
              inert={index !== current}
            >
              {(index === 0 || firstLoaded) && (
                <img
                  className={styles.photo}
                  src={photo}
                  alt={alt}
                  width={1000}
                  height={1190}
                  onLoad={index === 0 ? () => setFirstLoaded(true) : undefined}
                />
              )}

              {product && (
                <Link to={`/products/${product.id}`} className={styles.look}>
                  <span>Consigue un look similar</span>
                  {productName} →
                </Link>
              )}
            </div>
          );
        })}
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.toggle}
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Pausar el carrusel" : "Reanudar el carrusel"}
        >
          <span className={playing ? styles.pauseIcon : styles.playIcon} />
        </button>

        {SLIDES.map(({ productName }, index) => (
          <button
            key={productName}
            type="button"
            className={styles.dot}
            onClick={() => setCurrent(index)}
            aria-label={`Ver foto ${index + 1} de ${SLIDES.length}: ${productName}`}
            aria-current={index === current}
          />
        ))}
      </div>
    </div>
  );
}

export default HeroCarousel;
