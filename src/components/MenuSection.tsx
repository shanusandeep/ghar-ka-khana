import { Edit } from "lucide-react";
import DishCard from "./DishCard";
import { useAnalytics } from "@/hooks/useAnalytics";
import { useState } from "react";
import ImageModal from "./ImageModal";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

interface MenuItem {
  name: string;
  price: string;
  note?: string;
  image?: string;
  ingredients?: string[];
}

interface MenuSectionProps {
  category: string;
  items: MenuItem[];
}

const MenuSection = ({ category, items }: MenuSectionProps) => {
  const { trackEvent } = useAnalytics();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [modalImage, setModalImage] = useState<{ url: string; name: string; ingredients?: string[]; price?: string; note?: string; index: number } | null>(null);

  const handleImageClick = (imageUrl: string, itemName: string, index: number, ingredients?: string[], price?: string, note?: string) => {
    setModalImage({ url: imageUrl, name: itemName, ingredients, price, note, index });
    trackEvent('image_view', 'menu_item', `${category} - ${itemName}`);
  };

  const closeModal = () => {
    setModalImage(null);
  };

  const handleEditItem = (itemName: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent image modal from opening
    // Navigate to admin with edit item context - we'll need to implement this in admin
    navigate('/admin', { state: { editItem: itemName, category } });
  };

  const handlePreviousImage = () => {
    if (!modalImage) return;
    
    // Find the previous item with an image
    for (let i = modalImage.index - 1; i >= 0; i--) {
      const prevItem = items[i];
      if (prevItem.image) {
        setModalImage({
          url: prevItem.image,
          name: prevItem.name,
          ingredients: prevItem.ingredients,
          price: prevItem.price,
          note: prevItem.note,
          index: i
        });
        break;
      }
    }
  };

  const handleNextImage = () => {
    if (!modalImage) return;
    
    // Find the next item with an image
    for (let i = modalImage.index + 1; i < items.length; i++) {
      const nextItem = items[i];
      if (nextItem.image) {
        setModalImage({
          url: nextItem.image,
          name: nextItem.name,
          ingredients: nextItem.ingredients,
          price: nextItem.price,
          note: nextItem.note,
          index: i
        });
        break;
      }
    }
  };

  const handleOrder = (item: MenuItem) => {
    const message = `Hello GharKaKhana! I'd like to order ${item.name} (${item.price}${item.note ? ` - ${item.note}` : ''}) from your ${category} menu.`;
    trackEvent(
      'order_click',
      'menu_item',
      `${category} - ${item.name}`,
      parseFloat(item.price.replace(/[^0-9.]/g, ''))
    );
    window.open(`https://wa.me/12017131850?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <>
      <div id="menu" className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((item, index) => (
          <DishCard
            key={index}
            name={item.name}
            price={item.price}
            note={item.note}
            description={item.ingredients?.length ? item.ingredients.join(", ") : undefined}
            image={item.image}
            onImageClick={() =>
              handleImageClick(item.image!, item.name, index, item.ingredients, item.price, item.note)
            }
            onImageError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
            onOrder={() => handleOrder(item)}
            adminAction={
              user && (
                <button
                  onClick={(e) => handleEditItem(item.name, e)}
                  className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white text-ink hover:bg-haldi"
                  aria-label={`Edit ${item.name}`}
                  title="Edit item"
                >
                  <Edit className="h-4 w-4" />
                </button>
              )
            }
          />
        ))}
      </div>
      <p className="mt-14 text-lg text-ink/75">Every menu item is fully customizable to your taste.</p>

      {/* Image Modal */}
      <ImageModal
        isOpen={modalImage !== null}
        imageUrl={modalImage?.url || ''}
        imageName={modalImage?.name || ''}
        ingredients={modalImage?.ingredients}
        price={modalImage?.price}
        note={modalImage?.note}
        onClose={closeModal}
        onPrevious={handlePreviousImage}
        onNext={handleNextImage}
        currentIndex={modalImage?.index}
        totalItems={items.length}
        category={category}
      />
    </>
  );
};

export default MenuSection;
