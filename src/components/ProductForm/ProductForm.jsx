import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProducts } from "../../hooks/useProducts";
import { CATEGORIES } from "../../utils/categories";
import Button from "../Button/Button";
import styles from "./ProductForm.module.css";

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

function getImageError(file) {
  if (!IMAGE_TYPES.includes(file.type)) {
    return "La imagen debe ser JPEG, PNG o WebP";
  }

  if (file.size > MAX_IMAGE_SIZE) {
    return "La imagen no puede superar los 5 MB";
  }

  return null;
}

function ProductForm({ product }) {
  const navigate = useNavigate();

  const { createProduct, updateProduct } = useProducts();

  const [loading, setLoading] = useState(false);

  const [name, setName] = useState(product?.name ?? "");
  const [stock, setStock] = useState(product?.stock ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [price, setPrice] = useState(product?.price ?? "");
  const [category, setCategory] = useState(product?.category ?? "");
  const [imageFile, setImageFile] = useState(null);
  const [imageError, setImageError] = useState(null);

  const nameInputRef = useRef(null);

  useEffect(() => {
    nameInputRef.current?.focus();
  }, []);

  function handleFileChange(event) {
    const selectedFile = event.target.files[0];

    if (!selectedFile) return;

    const newImageError = getImageError(selectedFile);

    setImageError(newImageError);

    // Descartamos también la imagen anterior para no enviarla por error
    if (newImageError) {
      event.target.value = "";
      setImageFile(null);
      return;
    }

    setImageFile(selectedFile);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("stock", stock);
      formData.append("category", category);

      if (imageFile) {
        formData.append("imageUrl", imageFile);
      }

      if (product) {
        await updateProduct(product.id, formData);
      } else {
        await createProduct(formData);
      }

      navigate("/admin/products");
    } catch {
      // useProducts ya muestra el error; el formulario se queda abierto
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
    >
      <div className={styles.fields}>

        <label className={styles.field}>
          <span className={styles.label}>
            Nombre del producto
          </span>

          <input
            className={styles.input}
            ref={nameInputRef}
            name="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={120}
            disabled={loading}
            required
          />
        </label>

        <label className={`${styles.field} ${styles.descriptionField}`}>
          <span className={styles.label}>
            Descripción del producto
          </span>

          <textarea
            className={`${styles.input} ${styles.textarea}`}
            name="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            maxLength={2000}
            disabled={loading}
            rows="5"
          />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>
            Categoría
          </span>

          <select
            className={styles.input}
            name="category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            disabled={loading}
            required
          >
            <option value="" disabled>
              Elige una categoría
            </option>

            {CATEGORIES.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <div className={styles.row}>

          <label className={styles.field}>
            <span className={styles.label}>
              Precio
            </span>

            <input
              className={styles.input}
              name="price"
              type="number"
              min="0"
              step="0.01"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              disabled={loading}
              required
            />
          </label>

          <label className={styles.field}>
            <span className={styles.label}>
              Stock
            </span>

            <input
              className={styles.input}
              name="stock"
              type="number"
              min="0"
              step="1"
              value={stock}
              onChange={(event) => setStock(event.target.value)}
              disabled={loading}
              required
            />
          </label>

        </div>

        <label className={styles.field}>
          <span className={styles.label}>
            Imagen del producto
          </span>

          {product?.imageUrl && (
            <span className={styles.currentImage}>
              Este producto ya tiene una imagen. Selecciona otra
              solamente si quieres reemplazarla.
            </span>
          )}

          <input
            className={styles.fileInput}
            name="imageUrl"
            type="file"
            accept={IMAGE_TYPES.join(",")}
            onChange={handleFileChange}
            disabled={loading}
          />

          {imageError && (
            <span className={styles.imageError} role="alert">
              {imageError}
            </span>
          )}

          {imageFile && (
            <span className={styles.selectedFile}>
              Imagen seleccionada: {imageFile.name}
            </span>
          )}
        </label>

      </div>

      <div className={styles.actions}>
        <Button
          type="submit"
          size="small"
          disabled={loading}
        >
          {loading
            ? "Guardando..."
            : product
              ? "Actualizar producto"
              : "Crear producto"
          }
        </Button>
      </div>
    </form>
  );
}

export default ProductForm;