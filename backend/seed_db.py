import os
import random
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
import django
django.setup()

from django.contrib.auth import get_user_model
from products.models import Category, Product, Review

User = get_user_model()

# Create superuser and test users
admin, _ = User.objects.get_or_create(username='admin@aura.com', email='admin@aura.com', is_superuser=True, is_staff=True)
if _: admin.set_password('password123'); admin.save()

customer1, _ = User.objects.get_or_create(username='john@example.com', email='john@example.com')
if _: customer1.set_password('123456'); customer1.save()

customer2, _ = User.objects.get_or_create(username='jane@example.com', email='jane@example.com')
if _: customer2.set_password('123456'); customer2.save()

# Clear existing products to avoid duplicates during massive re-seed
Product.objects.all().delete()
Category.objects.all().delete()

working_urls = [
    "https://plus.unsplash.com/premium_photo-1676748933022-e1183e997436?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8cGVyZnVtZXxlbnwwfHx8fDE3NzI5ODQxMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080", 
    "https://images.unsplash.com/photo-1523293182086-7651a899d37f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mnx8cGVyZnVtZXxlbnwwfHx8fDE3NzI5ODQxMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080", 
    "https://images.unsplash.com/photo-1541643600914-78b084683601?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8M3x8cGVyZnVtZXxlbnwwfHx8fDE3NzI5ODQxMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080", 
    "https://images.unsplash.com/photo-1594035910387-fea47794261f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NHx8cGVyZnVtZXxlbnwwfHx8fDE3NzI5ODQxMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080", 
    "https://plus.unsplash.com/premium_photo-1679106770086-f4355693be1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8NXx8cGVyZnVtZXxlbnwwfHx8fDE3NzI5ODQxMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080", 
    "https://images.unsplash.com/photo-1458538977777-0549b2370168?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Nnx8cGVyZnVtZXxlbnwwfHx8fDE3NzI5ODQxMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080", 
    "https://images.unsplash.com/photo-1610461888750-10bfc601b874?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8N3x8cGVyZnVtZXxlbnwwfHx8fDE3NzI5ODQxMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080", 
    "https://images.unsplash.com/photo-1590736704728-f4730bb30770?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8OHx8cGVyZnVtZXxlbnwwfHx8fDE3NzI5ODQxMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080", 
    "https://plus.unsplash.com/premium_photo-1679064286615-e5e4d4940dfc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8OXx8cGVyZnVtZXxlbnwwfHx8fDE3NzI5ODQxMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080", 
    "https://images.unsplash.com/photo-1547887537-6158d64c35b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTB8fHBlcmZ1bWV8ZW58MHx8fHwxNzcyOTg0MTI2fDA&ixlib=rb-4.1.0&q=80&w=1080", 
    "https://images.unsplash.com/photo-1535683577427-740aaac4ec25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTF8fHBlcmZ1bWV8ZW58MHx8fHwxNzcyOTg0MTI2fDA&ixlib=rb-4.1.0&q=80&w=1080", 
    "https://images.unsplash.com/photo-1622618991746-fe6004db3a47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTJ8fHBlcmZ1bWV8ZW58MHx8fHwxNzcyOTg0MTI2fDA&ixlib=rb-4.1.0&q=80&w=1080", 
    "https://plus.unsplash.com/premium_photo-1670445045282-36648e89af6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTN8fHBlcmZ1bWV8ZW58MHx8fHwxNzcyOTg0MTI2fDA&ixlib=rb-4.1.0&q=80&w=1080", 
    "https://images.unsplash.com/photo-1543422655-ac1c6ca993ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTR8fHBlcmZ1bWV8ZW58MHx8fHwxNzcyOTg0MTI2fDA&ixlib=rb-4.1.0&q=80&w=1080", 
    "https://images.unsplash.com/photo-1588514912908-8f5891714f8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTV8fHBlcmZ1bWV8ZW58MHx8fHwxNzcyOTg0MTI2fDA&ixlib=rb-4.1.0&q=80&w=1080", 
    "https://images.unsplash.com/photo-1557170334-a9632e77c6e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTZ8fHBlcmZ1bWV8ZW58MHx8fHwxNzcyOTg0MTI2fDA&ixlib=rb-4.1.0&q=80&w=1080", 
    "https://plus.unsplash.com/premium_photo-1678449464118-75786d816fac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTd8fHBlcmZ1bWV8ZW58MHx8fHwxNzcyOTg0MTI2fDA&ixlib=rb-4.1.0&q=80&w=1080", 
    "https://images.unsplash.com/photo-1593487568720-92097fb460fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTh8fHBlcmZ1bWV8ZW58MHx8fHwxNzcyOTg0MTI2fDA&ixlib=rb-4.1.0&q=80&w=1080", 
    "https://images.unsplash.com/photo-1595425959632-34f2822322ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTl8fHBlcmZ1bWV8ZW58MHx8fHwxNzcyOTg0MTI2fDA&ixlib=rb-4.1.0&q=80&w=1080", 
    "https://images.unsplash.com/photo-1587017539504-67cfbddac569?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjB8fHBlcmZ1bWV8ZW58MHx8fHwxNzcyOTg0MTI2fDA&ixlib=rb-4.1.0&q=80&w=1080"
]

# Create Categories with realistic images
categories_data = [
    {'name': 'Eau de Parfum', 'slug': 'edp', 'desc': 'High concentration, long-lasting fragrances.', 'img': working_urls[1]},
    {'name': 'Eau de Toilette', 'slug': 'edt', 'desc': 'Lighter concentration for everyday wear.', 'img': working_urls[4]},
    {'name': 'Attars & Oils', 'slug': 'attar', 'desc': 'Pure, concentrated perfume oils.', 'img': working_urls[5]},
    {'name': 'Gift Sets', 'slug': 'gift-sets', 'desc': 'Curated collections perfect for gifting.', 'img': working_urls[6]},
    {'name': 'Men', 'slug': 'men', 'desc': 'Masculine and bold fragrances.', 'img': working_urls[7]},
    {'name': 'Women', 'slug': 'women', 'desc': 'Feminine, floral and sweet fragrances.', 'img': working_urls[8]},
    {'name': 'Unisex', 'slug': 'unisex', 'desc': 'Versatile scents for everyone.', 'img': working_urls[9]}
]

categories = {}
for c in categories_data:
    cat, _ = Category.objects.get_or_create(name=c['name'], slug=c['slug'], defaults={'description': c['desc'], 'image_url': c['img']})
    categories[c['slug']] = cat

# Products with High Quality Unsplash Images mapped to multiple/correct categories if possible. 
products_to_seed = [
    # EDP
    {'name': 'Oud Wood Intense', 'brand': 'Tom Ford', 'slug': 'oud-wood-intense', 'cat': 'edp', 'price': 250.00, 'size': 50, 'img': working_urls[0]},
    {'name': 'Baccarat Rouge 540', 'brand': 'Maison Francis Kurkdjian', 'slug': 'baccarat-rouge-540', 'cat': 'unisex', 'price': 320.00, 'size': 70, 'img': working_urls[1]},
    {'name': 'Santal 33', 'brand': 'Le Labo', 'slug': 'santal-33', 'cat': 'unisex', 'price': 195.00, 'size': 50, 'img': working_urls[2]},
    {'name': 'Black Orchid', 'brand': 'Tom Ford', 'slug': 'black-orchid', 'cat': 'women', 'price': 150.00, 'size': 50, 'img': working_urls[3]},
    {'name': 'Portrait of a Lady', 'brand': 'Frederic Malle', 'slug': 'portrait-of-a-lady', 'cat': 'women', 'price': 290.00, 'size': 100, 'img': working_urls[4]},
    {'name': 'Aventus', 'brand': 'Creed', 'slug': 'aventus', 'cat': 'men', 'price': 435.00, 'size': 100, 'img': working_urls[5]},
    {'name': 'Oud Ispahan', 'brand': 'Christian Dior', 'slug': 'oud-ispahan', 'cat': 'edp', 'price': 260.00, 'size': 125, 'img': working_urls[6]},
    {'name': 'Tobacco Vanille', 'brand': 'Tom Ford', 'slug': 'tobacco-vanille', 'cat': 'men', 'price': 250.00, 'size': 50, 'img': working_urls[7]},
    
    # EDT
    {'name': 'Bleu de Chanel', 'brand': 'Chanel', 'slug': 'bleu-de-chanel', 'cat': 'men', 'price': 130.00, 'size': 100, 'img': working_urls[8]},
    {'name': 'Sauvage', 'brand': 'Dior', 'slug': 'sauvage', 'cat': 'men', 'price': 115.00, 'size': 100, 'img': working_urls[9]},
    {'name': 'Acqua di Gio', 'brand': 'Giorgio Armani', 'slug': 'acqua-di-gio', 'cat': 'men', 'price': 105.00, 'size': 100, 'img': working_urls[10]},
    {'name': 'Light Blue', 'brand': 'Dolce & Gabbana', 'slug': 'light-blue', 'cat': 'women', 'price': 90.00, 'size': 100, 'img': working_urls[11]},
    {'name': 'Terre d\'Hermes', 'brand': 'Hermes', 'slug': 'terre-d-hermes', 'cat': 'edt', 'price': 125.00, 'size': 100, 'img': working_urls[12]},

    # Attars
    {'name': 'Majestic Rose Attar', 'brand': 'Amouage', 'slug': 'majestic-rose-attar', 'cat': 'attar', 'price': 500.00, 'size': 12, 'img': working_urls[13]},
    {'name': 'Royal Amber', 'brand': 'Abdul Samad Al Qurashi', 'slug': 'royal-amber', 'cat': 'attar', 'price': 350.00, 'size': 12, 'img': working_urls[14]},
    {'name': 'Musk Tahara', 'brand': 'Arabian Oud', 'slug': 'musk-tahara', 'cat': 'attar', 'price': 85.00, 'size': 12, 'img': working_urls[15]},

    # Gift Sets
    {'name': 'Discovery Collection', 'brand': 'Maison Margiela', 'slug': 'discovery-collection', 'cat': 'gift-sets', 'price': 70.00, 'size': 30, 'img': working_urls[16]},
    {'name': 'Holiday Miniatures', 'brand': 'Penhaligon\'s', 'slug': 'holiday-miniatures', 'cat': 'gift-sets', 'price': 65.00, 'size': 25, 'img': working_urls[17]},
    {'name': 'Private Blend Journey', 'brand': 'Tom Ford', 'slug': 'private-blend-journey', 'cat': 'gift-sets', 'price': 180.00, 'size': 50, 'img': working_urls[18]},
    {'name': 'The Icons Set', 'brand': 'Jo Malone', 'slug': 'the-icons-set', 'cat': 'gift-sets', 'price': 110.00, 'size': 45, 'img': working_urls[19]},
]

dummy_reviews = [
    "Absolutely stunning fragrance. It lasts all day.",
    "A bit too strong for my taste, but undeniably high quality.",
    "My signature scent. Get compliments everywhere I go.",
    "Overpriced, but the packaging is nice.",
    "Incredible projection and sillage. A masterpiece."
]

for p_data in products_to_seed:
    catStr = p_data['cat']
    if catStr not in categories: continue
    
    product = Product.objects.create(
        category=categories[catStr],
        name=p_data['name'],
        slug=p_data['slug'],
        brand=p_data['brand'],
        description=f"Experience the luxurious essence of {p_data['name']} by {p_data['brand']}. This premium fragrance is crafted to leave a lasting impression.",
        price=p_data['price'],
        size_ml=p_data['size'],
        stock=random.randint(5, 50),
        image_url=p_data['img']
    )
    
    # Generate 1-5 random reviews for each product
    num_reviews = random.randint(1, 4)
    total_rating = 0
    
    for _ in range(num_reviews):
        rating = random.randint(3, 5) # Mostly positive for realism
        total_rating += rating
        Review.objects.create(
            product=product,
            user=random.choice([customer1, customer2, admin]),
            name=random.choice(['John D.', 'Jane S.', 'Alex M.', 'Taylor R.']),
            rating=rating,
            comment=random.choice(dummy_reviews)
        )
    
    product.num_reviews = num_reviews
    product.rating = total_rating / num_reviews
    product.save()

print(f"Successfully seeded {len(products_to_seed)} products with reviews and images.")
