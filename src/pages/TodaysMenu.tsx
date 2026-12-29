import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import PageHeader from '@/components/PageHeader'
import PageBand from '@/components/PageBand'
import DishCard from '@/components/DishCard'
import SiteFooter from '@/components/SiteFooter'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'
import { todaysMenuApi } from '@/services/api'
import { format } from 'date-fns'

const TodaysMenu = () => {
  const navigate = useNavigate()
  const [todaysMenuItems, setTodaysMenuItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [currentDate] = useState(format(new Date(), 'yyyy-MM-dd'))

  useEffect(() => {
    window.scrollTo(0, 0)
    loadTodaysMenu()
  }, [])

  const loadTodaysMenu = async () => {
    try {
      setLoading(true)
      const data = await todaysMenuApi.getForDate(currentDate)
      setTodaysMenuItems(data || [])
    } catch (error) {
      console.error('Error loading today\'s menu:', error)
      // If table doesn't exist, show empty state gracefully
      setTodaysMenuItems([])
    } finally {
      setLoading(false)
    }
  }

  // Try to resolve a specific image for a known item name when no image_url is present
  const getItemImage = (categoryName: string, itemName: string) => {
    const normalizeName = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "").trim();

    // Map of known items to local images (served from public/)
    const itemImageMap: { [key: string]: { [key: string]: string } } = {
      "starter items": {
        [normalizeName("Chhole Bhature")]: "/food_pics/starter/chhole-bhature.png",
        [normalizeName("Chole Bhature")]: "/food_pics/starter/chhole-bhature.png",
        [normalizeName("Chana Bhature")]: "/food_pics/starter/chhole-bhature.png",
        [normalizeName("Chana Bhatura")]: "/food_pics/starter/chhole-bhature.png",
        // Gobi Manchurian variants
        [normalizeName("Gobi Manchurian")]: "/food_pics/starter/gobi-manchurian.png",
        [normalizeName("Gobhi Manchurian")]: "/food_pics/starter/gobi-manchurian.png",
        [normalizeName("Cauliflower Manchurian")]: "/food_pics/starter/gobi-manchurian.png",
        // Veg Noodles variants (and common misspellings)
        [normalizeName("Veg Noodles")]: "/food_pics/starter/veg-noodles.png",
        [normalizeName("Vegetable Noodles")]: "/food_pics/starter/veg-noodles.png",
        [normalizeName("Veg Hakka Noodles")]: "/food_pics/starter/veg-noodles.png",
        [normalizeName("Veg Noodels")]: "/food_pics/starter/veg-noodles.png",
        // Kaati/Kathi rolls
        [normalizeName("Veg Kaati Roll")]: "/food_pics/starter/veg-kaati-roll.png",
        [normalizeName("Veg Kathi Roll")]: "/food_pics/starter/veg-kaati-roll.png",
        [normalizeName("Egg Kaati Roll")]: "/food_pics/starter/egg-kaati-roll.png",
        [normalizeName("Egg Kathi Roll")]: "/food_pics/starter/egg-kaati-roll.png",
        [normalizeName("Chicken Kaati Roll")]: "/food_pics/starter/chicken-kaati-roll.png",
        [normalizeName("Chicken Kathi Roll")]: "/food_pics/starter/chicken-kaati-roll.png",
        // Pakodas
        [normalizeName("Moong Dal Pakoda")]: "/food_pics/starter/moong-dal-pakoda.png",
        [normalizeName("Mung Dal Pakoda")]: "/food_pics/starter/moong-dal-pakoda.png",
        [normalizeName("Moong Daal Pakoda")]: "/food_pics/starter/moong-dal-pakoda.png",
        [normalizeName("Palak Onion Pakoda")]: "/food_pics/starter/palak-onion-pakoda.png",
        [normalizeName("Spinach Onion Pakoda")]: "/food_pics/starter/palak-onion-pakoda.png",
        // Soya Chaap variants
        [normalizeName("Soya Chaap")]: "/food_pics/starter/malai-soya-chaap.png",
        [normalizeName("Soya Chaap Malai")]: "/food_pics/starter/malai-soya-chaap.png",
        [normalizeName("Malai Soya Chaap")]: "/food_pics/starter/malai-soya-chaap.png",
        [normalizeName("Soya Chaap Malai Tikka")]: "/food_pics/starter/malai-soya-chaap.png",
        [normalizeName("Soya Chaap Tikka")]: "/food_pics/starter/malai-soya-chaap.png",
        [normalizeName("Soya Chaaap")]: "/food_pics/starter/malai-soya-chaap.png",
        // Veg Sliders variants
        [normalizeName("Veg Sliders")]: "/food_pics/starter/veg-sliders.png",
        [normalizeName("Vegetable Sliders")]: "/food_pics/starter/veg-sliders.png",
        [normalizeName("Veg Slider")]: "/food_pics/starter/veg-sliders.png",
        // Dahi Vada variants
        [normalizeName("Dahi Vada")]: "/food_pics/starter/dahi-vada.png",
        [normalizeName("Dahi Wada")]: "/food_pics/starter/dahi-vada.png",
        [normalizeName("Dahi Bhalla")]: "/food_pics/starter/dahi-vada.png",
        [normalizeName("Dahi Vade")]: "/food_pics/starter/dahi-vada.png",
        // Moong Dal Kachori variants
        [normalizeName("Moong Dal Kachori")]: "/food_pics/starter/moong-dal-kachori.png",
        [normalizeName("Mung Dal Kachori")]: "/food_pics/starter/moong-dal-kachori.png",
        [normalizeName("Moong Daal Kachori")]: "/food_pics/starter/moong-dal-kachori.png",
        [normalizeName("Dal Kachori")]: "/food_pics/starter/moong-dal-kachori.png",
        // Veg Cutlet variants
        [normalizeName("Veg Cutlet")]: "/food_pics/starter/veg-cutlet.png",
        [normalizeName("Vegetable Cutlet")]: "/food_pics/starter/veg-cutlet.png",
        [normalizeName("Veg Cutlets")]: "/food_pics/starter/veg-cutlet.png",
        // Cajun Potatoes variants
        [normalizeName("Cajun Potatoes")]: "/food_pics/starter/cajun-potatoes.png",
        [normalizeName("Cajun Potato")]: "/food_pics/starter/cajun-potatoes.png",
        // Pinwheel Rolls variants
        [normalizeName("Pinwheel Rolls")]: "/food_pics/starter/pinwheel-rolls.png",
        [normalizeName("Pinwheel Roll")]: "/food_pics/starter/pinwheel-rolls.png",
        // Veg Puff variants
        [normalizeName("Veg Puff")]: "/food_pics/starter/veg-puff.png",
        [normalizeName("Vegetable Puff")]: "/food_pics/starter/veg-puff.png",
        [normalizeName("Veg Puffs")]: "/food_pics/starter/veg-puff.png",
        // Babycorn Chilli variants
        [normalizeName("Babycorn Chilli")]: "/food_pics/starter/babycorn-chilli.png",
        [normalizeName("Baby Corn Chilli")]: "/food_pics/starter/babycorn-chilli.png",
        [normalizeName("Babycorn Chili")]: "/food_pics/starter/babycorn-chilli.png",
        [normalizeName("Baby Corn Chili")]: "/food_pics/starter/babycorn-chilli.png",
        // Fish Fry variants
        [normalizeName("Fish Fry")]: "/food_pics/starter/fish-fry.png",
        [normalizeName("Sev Khamni")]: "/food_pics/starter/Sev Khamni.png",
        [normalizeName("Sev Khamani")]: "/food_pics/starter/Sev Khamni.png",
        // Momo variants
        [normalizeName("Veg Momos")]: "/food_pics/starter/veg-momos.png",
        [normalizeName("Veg Momo")]: "/food_pics/starter/veg-momos.png",
        [normalizeName("Vegetable Momos")]: "/food_pics/starter/veg-momos.png",
        [normalizeName("Fried Veg Momos")]: "/food_pics/starter/fried-veg-momos.png",
        [normalizeName("Fried Veg Momo")]: "/food_pics/starter/fried-veg-momos.png",
        [normalizeName("Chicken Momos")]: "/food_pics/starter/chicken-momos.png",
        [normalizeName("Chicken Momo")]: "/food_pics/starter/chicken-momos.png",
        [normalizeName("Fried Chicken Momos")]: "/food_pics/starter/fried-chicken-momos.png",
        [normalizeName("Fried Chicken Momo")]: "/food_pics/starter/fried-chicken-momos.png",
        // Aloo Chat variants
        [normalizeName("Aloo Chat")]: "/food_pics/starter/aloo-chat.png",
        [normalizeName("Aloo Chaat")]: "/food_pics/starter/aloo-chat.png",
        [normalizeName("Alu Chat")]: "/food_pics/starter/aloo-chat.png",
        [normalizeName("Alu Chaat")]: "/food_pics/starter/aloo-chat.png",
        // Vada Pav variants
        [normalizeName("Vada Pav")]: "/food_pics/starter/vada-pav.png"
      },
      "breads": {
        [normalizeName("Aloo Paratha")]: "/food_pics/breads/aloo-paratha.png",
        [normalizeName("Aloo Paratha Plate")]: "/food_pics/breads/aloo-paratha.png",
        [normalizeName("Poori")]: "/food_pics/breads/poori.png",
        [normalizeName("Puri")]: "/food_pics/breads/poori.png",
        [normalizeName("Gobhi Paratha")]: "/food_pics/breads/gobhi-paratha.png",
        [normalizeName("Gobi Paratha")]: "/food_pics/breads/gobhi-paratha.png",
        [normalizeName("Roti")]: "/food_pics/breads/roti.png",
        [normalizeName("Chapati")]: "/food_pics/breads/roti.png",
        [normalizeName("Paneer Paratha")]: "/food_pics/breads/paneer-paratha.png",
        [normalizeName("Onion Paratha")]: "/food_pics/breads/onion-paratha.png",
        [normalizeName("Thepla")]: "/food_pics/breads/thepla.png",
        [normalizeName("Methi Thepla")]: "/food_pics/breads/thepla.png",
        [normalizeName("Plain Paratha")]: "/food_pics/breads/plain-paratha.png",
        [normalizeName("Bhatura")]: "/food_pics/breads/bhatura.png",
        [normalizeName("Bhature")]: "/food_pics/breads/bhatura.png",
        [normalizeName("Baati")]: "/food_pics/breads/Baati.png",
        [normalizeName("Litti")]: "/food_pics/breads/Litti.png",
        // Sattu Paratha variants
        [normalizeName("Sattu Paratha")]: "/food_pics/breads/sattu-paratha.png",
        [normalizeName("Sattu Ka Paratha")]: "/food_pics/breads/sattu-paratha.png",
        [normalizeName("Satu Paratha")]: "/food_pics/breads/sattu-paratha.png"
      },
      "dessert": {
        [normalizeName("Moong Dal Halwa")]: "/food_pics/desert/moong-dal-halwa.png",
        [normalizeName("Mung Dal Halwa")]: "/food_pics/desert/moong-dal-halwa.png",
        [normalizeName("Moong Daal Halwa")]: "/food_pics/desert/moong-dal-halwa.png",
        // Gajar Ka Halwa variants
        [normalizeName("Gajar ka Halwa")]: "/food_pics/desert/gajar-ka-halwa.png",
        [normalizeName("Gajar Ka Halwa")]: "/food_pics/desert/gajar-ka-halwa.png",
        [normalizeName("Gajar Ka Halva")]: "/food_pics/desert/gajar-ka-halwa.png",
        [normalizeName("Carrot Halwa")]: "/food_pics/desert/gajar-ka-halwa.png",
        // Rasmalai variants
        [normalizeName("Rasmalai")]: "/food_pics/desert/rasmalai.png",
        [normalizeName("Ras Malai")]: "/food_pics/desert/rasmalai.png",
        // Kalakand variants
        [normalizeName("Kalakand")]: "/food_pics/desert/kalakand.png",
        [normalizeName("Kala Kand")]: "/food_pics/desert/kalakand.png",
        [normalizeName("Kalakhand")]: "/food_pics/desert/kalakand.png",
        // Gulab Jamun variants
        [normalizeName("Gulab Jamun")]: "/food_pics/desert/gulab-jamun.png",
        [normalizeName("Gulab Jamoon")]: "/food_pics/desert/gulab-jamun.png",
        [normalizeName("Gulabjamun")]: "/food_pics/desert/gulab-jamun.png",
        [normalizeName("Gulab Jaman")]: "/food_pics/desert/gulab-jamun.png",
        // Gulab Jamun Shots variants
        [normalizeName("Gulab Jamun Shots")]: "/food_pics/desert/gulab-jamun-shots.png",
        [normalizeName("Gulab Jamoon Shots")]: "/food_pics/desert/gulab-jamun-shots.png",
        [normalizeName("Gulabjamun Shots")]: "/food_pics/desert/gulab-jamun-shots.png",
        [normalizeName("Gulab Jamun Shot")]: "/food_pics/desert/gulab-jamun-shots.png",
        // Baklava variants
        [normalizeName("Baklava")]: "/food_pics/desert/baklava.png",
        [normalizeName("Baklawa")]: "/food_pics/desert/baklava.png",
        // Paan variants
        [normalizeName("Paan")]: "/food_pics/desert/paan.png",
        [normalizeName("Betel Paan")]: "/food_pics/desert/paan.png",
        [normalizeName("Sweet Paan")]: "/food_pics/desert/paan.png",
        [normalizeName("Meetha Paan")]: "/food_pics/desert/paan.png",
        // Fruit Custard variants
        [normalizeName("Fruit Custard")]: "/food_pics/desert/fruit-custard.png",
        [normalizeName("Fruit Custurd")]: "/food_pics/desert/fruit-custard.png",
        [normalizeName("Mixed Fruit Custard")]: "/food_pics/desert/fruit-custard.png"
      },
      "rice": {
        [normalizeName("Tava Pulav")]: "/food_pics/rice/tava-pulav.png",
        [normalizeName("Tawa Pulav")]: "/food_pics/rice/tava-pulav.png",
        [normalizeName("Tawa Pulao")]: "/food_pics/rice/tava-pulav.png",
        [normalizeName("Veg Fried Rice")]: "/food_pics/rice/veg-fried-rice.png",
        [normalizeName("Vegetable Fried Rice")]: "/food_pics/rice/veg-fried-rice.png",
        [normalizeName("Chicken Fried Rice")]: "/food_pics/rice/chicken-fried-rice.png",
        [normalizeName("Kathal Biryani")]: "/food_pics/rice/kathal-biryani.png",
        [normalizeName("Jackfruit Biryani")]: "/food_pics/rice/kathal-biryani.png",
        [normalizeName("Navratan Pulav")]: "/food_pics/rice/navratan-pulav.png",
        [normalizeName("Navratna Pulav")]: "/food_pics/rice/navratan-pulav.png",
        [normalizeName("Navratan Pulao")]: "/food_pics/rice/navratan-pulav.png",
        [normalizeName("Egg Fried Rice")]: "/food_pics/rice/egg-fried-rice.png",
        [normalizeName("Anda Fried Rice")]: "/food_pics/rice/egg-fried-rice.png",
        // Chicken Biryani variants
        [normalizeName("Chicken Biryani")]: "/food_pics/rice/chicken-biryani.png",
        [normalizeName("Chicken Biriyani")]: "/food_pics/rice/chicken-biryani.png",
        [normalizeName("Chicken Dum Biryani")]: "/food_pics/rice/chicken-biryani.png",
        // Veg Biryani variants
        [normalizeName("Veg Biryani")]: "/food_pics/rice/veg-biryani.png",
        [normalizeName("Vegetable Biryani")]: "/food_pics/rice/veg-biryani.png",
        [normalizeName("Veg Biriyani")]: "/food_pics/rice/veg-biryani.png",
        [normalizeName("Vegetable Biriyani")]: "/food_pics/rice/veg-biryani.png"
      },
      "main course": {
        [normalizeName("Chhole Bhature")]: "/food_pics/main_course/chhole-bhature.jpg",
        [normalizeName("Chole Bhature")]: "/food_pics/main_course/chhole-bhature.jpg",
        [normalizeName("Chana Bhature")]: "/food_pics/main_course/chhole-bhature.jpg",
        [normalizeName("Chana Bhatura")]: "/food_pics/main_course/chhole-bhature.jpg",
        [normalizeName("Bharva Karela")]: "/food_pics/main_course/bharva-karela.png",
        [normalizeName("Bharwan Karela")]: "/food_pics/main_course/bharva-karela.png",
        [normalizeName("Stuffed Karela")]: "/food_pics/main_course/bharva-karela.png",
        [normalizeName("Dal Fry")]: "/food_pics/main_course/dal-fry.png",
        [normalizeName("Dal Tadka")]: "/food_pics/main_course/dal-fry.png",
        [normalizeName("Dal Makhni")]: "/food_pics/main_course/dal-makhni.png",
        [normalizeName("Dal Makhani")]: "/food_pics/main_course/dal-makhni.png",
        [normalizeName("Mix Veg")]: "/food_pics/main_course/mix-veg.png",
        [normalizeName("Mixed Veg")]: "/food_pics/main_course/mix-veg.png",
        [normalizeName("Mixed Vegetable")]: "/food_pics/main_course/mix-veg.png",
        [normalizeName("Malai Kofta")]: "/food_pics/main_course/malai-kofta.png",
        [normalizeName("Paneer Bhurji")]: "/food_pics/main_course/paneer-bhurji.png",
        // New additions
        [normalizeName("Egg Bhurji")]: "/food_pics/main_course/egg-bhurji.png",
        [normalizeName("Anda Bhurji")]: "/food_pics/main_course/egg-bhurji.png",
        [normalizeName("Matar Paneer")]: "/food_pics/main_course/matar-paneer.png",
        [normalizeName("Mattar Paneer")]: "/food_pics/main_course/matar-paneer.png",
        [normalizeName("Mutter Paneer")]: "/food_pics/main_course/matar-paneer.png",
        [normalizeName("Peas Paneer")]: "/food_pics/main_course/matar-paneer.png",
        // Baingan/Baigan Bharta
        [normalizeName("Baigan Bharta")]: "/food_pics/main_course/baigan-bharta.png",
        [normalizeName("Baingan Bharta")]: "/food_pics/main_course/baigan-bharta.png",
        // New additions - Kadhi, Kaala Chana, Aloo Matar
        [normalizeName("Kadhi")]: "/food_pics/main_course/kadhi.png",
        [normalizeName("Kaala Chana")]: "/food_pics/main_course/kaala-chana.png",
        [normalizeName("Kala Chana")]: "/food_pics/main_course/kaala-chana.png",
        [normalizeName("Black Chana")]: "/food_pics/main_course/kaala-chana.png",
        [normalizeName("Aloo Matar")]: "/food_pics/main_course/aloo-matar.png",
        [normalizeName("Aloo Mattar")]: "/food_pics/main_course/aloo-matar.png",
        [normalizeName("Potato Peas")]: "/food_pics/main_course/aloo-matar.png",
        [normalizeName("Eggplant Bharta")]: "/food_pics/main_course/baigan-bharta.png",
        // Egg Curry
        [normalizeName("Egg Curry")]: "/food_pics/main_course/egg-curry.png",
        [normalizeName("Anda Curry")]: "/food_pics/main_course/egg-curry.png",
        // Baigan/Baingan Kalonji
        [normalizeName("Baigan Kalonji")]: "/food_pics/main_course/baigan-kalonji.png",
        [normalizeName("Baingan Kalonji")]: "/food_pics/main_course/baigan-kalonji.png",
        [normalizeName("Eggplant Kalonji")]: "/food_pics/main_course/baigan-kalonji.png",
        // Palak Paneer variants
        [normalizeName("Palak Paneer")]: "/food_pics/main_course/palak-paneer.png",
        [normalizeName("Saag Paneer")]: "/food_pics/main_course/palak-paneer.png",
        [normalizeName("Spinach Paneer")]: "/food_pics/main_course/palak-paneer.png",
        // Achari Chicken
        [normalizeName("Achari Chicken")]: "/food_pics/main_course/achari-chicken.png",
        // Bhindi Fry
        [normalizeName("Bhindi Fry")]: "/food_pics/main_course/bhindi-fry.png",
        [normalizeName("Okra Fry")]: "/food_pics/main_course/bhindi-fry.png",
        // Kadhai/Kadai/Karahi Chicken variants
        [normalizeName("Kadhai Chicken")]: "/food_pics/main_course/kadhai-chicken.png",
        [normalizeName("Kadai Chicken")]: "/food_pics/main_course/kadhai-chicken.png",
        [normalizeName("Karahi Chicken")]: "/food_pics/main_course/kadhai-chicken.png",
        [normalizeName("Chicken Kadhai")]: "/food_pics/main_course/kadhai-chicken.png",
        // Aloo Gobi/Gobhi Masala variants
        [normalizeName("Aloo Gobi Masala")]: "/food_pics/main_course/aloo-gobhi-masala.png",
        [normalizeName("Aloo Gobhi Masala")]: "/food_pics/main_course/aloo-gobhi-masala.png",
        [normalizeName("Aloo Gobi")]: "/food_pics/main_course/aloo-gobhi-masala.png",
        [normalizeName("Aloo Gobhi")]: "/food_pics/main_course/aloo-gobhi-masala.png",
        // Paneer Butter Masala variants
        [normalizeName("Paneer Butter Masala")]: "/food_pics/main_course/paneer-butter-masala.png",
        [normalizeName("Paneer Makhani")]: "/food_pics/main_course/paneer-butter-masala.png",
        [normalizeName("Butter Paneer")]: "/food_pics/main_course/paneer-butter-masala.png",
        // Rajma variants
        [normalizeName("Rajma")]: "/food_pics/main_course/Rajma.png",
        [normalizeName("Rajmah")]: "/food_pics/main_course/Rajma.png",
        [normalizeName("Kidney Beans")]: "/food_pics/main_course/Rajma.png",
        [normalizeName("Red Kidney Beans")]: "/food_pics/main_course/Rajma.png",
        // Butter Chicken variants
        [normalizeName("Butter Chicken")]: "/food_pics/main_course/butter-chicken.png",
        [normalizeName("Butter Chiken")]: "/food_pics/main_course/butter-chicken.png",
        // Mutton Roganjosh variants
        [normalizeName("Mutton Roganjosh")]: "/food_pics/main_course/mutton-roganjosh.png",
        [normalizeName("Mutton Rogan Josh")]: "/food_pics/main_course/mutton-roganjosh.png",
        [normalizeName("Mutton Rogan Gosh")]: "/food_pics/main_course/mutton-roganjosh.png",
        [normalizeName("Litti Chokha")]: "/food_pics/main_course/Litti Chokha.png",
        [normalizeName("Navratan Korma")]: "/food_pics/main_course/Navratan Korma.png"
      }
    };

    const normalizedCategory = categoryName.toLowerCase();
    const normalizedItemName = normalizeName(itemName);
    
    return itemImageMap[normalizedCategory]?.[normalizedItemName] || null;
  };

  const getDefaultImage = (categoryName: string) => {
    return "/images/image-coming-soon.png";
  }

  const getItemImageSrc = (item: any) => {
    const categoryName = item.menu_items?.menu_categories?.name || 'Unknown Category';
    
    // First try the database image_url
    if (item.menu_items?.image_url) {
      return item.menu_items.image_url;
    }
    
    // Then try to find a specific local image for this item
    const localImage = getItemImage(categoryName, item.menu_items?.name || '');
    if (localImage) {
      return localImage;
    }
    
    // Finally fallback to category default
    return getDefaultImage(categoryName);
  }

  const formatPrice = (item: any) => {
    const menuItem = item.menu_items;
    if (!menuItem) return "Price not available";

    const prices: string[] = [];

    if (menuItem.price_per_piece && menuItem.pieces_per_plate) {
      prices.push(`$${menuItem.price_per_piece} per piece`);
      if (menuItem.price_per_plate) {
        prices.push(`$${menuItem.price_per_plate} per plate`);
      }
    } else {
      if (menuItem.price_per_plate) prices.push(`$${menuItem.price_per_plate}`);
      if (menuItem.price_half_tray) prices.push(`$${menuItem.price_half_tray}`);
      if (menuItem.price_full_tray) prices.push(`$${menuItem.price_full_tray}`);
    }
    
    if (prices.length === 0) return "Price not set";
    if (prices.length === 1) return prices[0];
    return prices.join(" / ");
  };

  // Group items by category
  const groupedItems = todaysMenuItems.reduce((acc: any, item) => {
    const categoryName = item.menu_items?.menu_categories?.name || 'Other';
    if (!acc[categoryName]) {
      acc[categoryName] = [];
    }
    acc[categoryName].push(item);
    return acc;
  }, {});

  const openWhatsApp = () => window.open("https://wa.me/12017131850", "_blank")

  return (
    <div className="min-h-screen bg-white text-ink">
      <PageHeader showBackButton backTo="/" activeSection="todays-menu" />
      <PageBand
        title="Today's menu"
        hindi="आज का मेनू"
        surface="bg-mirch text-white"
        image="/images/dishes/aloo-paratha.webp"
        imageAlt="Aloo paratha"
      >
        {format(new Date(), 'EEEE, MMMM d')}
      </PageBand>

      <main className="container min-h-[40vh] py-12 md:py-16">
        {loading ? (
          <div role="status" className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <span className="sr-only">Loading today's menu...</span>
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="aspect-[5/4] animate-pulse rounded-lg bg-ink/10" />
            ))}
          </div>
        ) : todaysMenuItems.length === 0 ? (
          <div>
            <h2 className="poster text-5xl md:text-7xl">No special menu today</h2>
            <p className="mt-4 max-w-[50ch] text-xl leading-snug">
              We don't have a special menu available for pickup today. Have a look at our regular menu instead.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button onClick={() => navigate("/")} className="btn btn-ink">View full menu</button>
              <button onClick={openWhatsApp} className="btn btn-line">Contact us</button>
            </div>
          </div>
        ) : (
          <div className="space-y-16">
            {Object.entries(groupedItems).map(([categoryName, items]: [string, any]) => (
              <section key={categoryName}>
                <h2 className="poster mb-7 text-5xl md:text-6xl">{categoryName}</h2>
                <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {items.map((item: any) => (
                    <DishCard
                      key={item.id}
                      name={item.menu_items?.name}
                      price={formatPrice(item)}
                      description={item.menu_items?.description}
                      specialNote={item.special_note}
                      image={getItemImageSrc(item)}
                      onImageError={(e) => {
                        e.currentTarget.src = getDefaultImage(item.menu_items?.menu_categories?.name || 'Main Course')
                      }}
                      onOrder={openWhatsApp}
                    />
                  ))}
                </div>
              </section>
            ))}
            <p className="text-xl">Call or WhatsApp us to place your order for pickup today.</p>
          </div>
        )}
      </main>

      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  )
}

export default TodaysMenu
