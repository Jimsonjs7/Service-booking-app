from django.core.management.base import BaseCommand
from api.models import Category, Tasker, Trip
import random

class Command(BaseCommand):
    help = 'Seeds database with initial data'

    def handle(self, *args, **kwargs):
        self.stdout.write('Seeding data...')
        Category.objects.all().delete()
        Tasker.objects.all().delete()
        
        categories = [
            {'name': 'Cleaning', 'icon': 'https://cdn-icons-png.flaticon.com/512/995/995016.png', 'desc': 'House and Office Cleaning'},
            {'name': 'Plumbing', 'icon': 'https://cdn-icons-png.flaticon.com/512/732/732554.png', 'desc': 'Leak repairs and pipe installation'},
            {'name': 'Electrical', 'icon': 'https://cdn-icons-png.flaticon.com/512/2933/2933116.png', 'desc': 'Wiring and appliance repair'},
            {'name': 'Moving', 'icon': 'https://cdn-icons-png.flaticon.com/512/713/713311.png', 'desc': 'Help with moving boxes and furniture'},
            {'name': 'Painting', 'icon': 'https://cdn-icons-png.flaticon.com/512/2972/2972106.png', 'desc': 'Interior and exterior painting'}
        ]
        
        for c in categories:
            cat = Category.objects.create(name=c['name'], iconUrl=c['icon'], description=c['desc'])
            
            for i in range(random.randint(3, 5)):
                t = Tasker.objects.create(
                    name=f"{c['name']} Pro {i+1}",
                    category=cat,
                    rating=round(random.uniform(4.0, 5.0), 1),
                    profilePicUrl=f"https://randomuser.me/api/portraits/{random.choice(['men', 'women'])}/{random.randint(1,90)}.jpg",
                    bio=f"Expert in {c['name']} with {random.randint(2, 10)} years of experience.",
                    asset_type="Vehicle" if c['name'] in ['Moving', 'Plumbing'] else "Tools",
                    asset_model="Van" if c['name'] == 'Moving' else "Kit",
                    asset_color="White",
                    asset_identifier=f"ID-{random.randint(1000,9999)}",
                    asset_summary="Verified equipment"
                )
                
                # Add trips
                for j in range(random.randint(2, 5)):
                    Trip.objects.create(tasker=t, description=f"Completed {c['name']} job at Location {j+1}")

        self.stdout.write(self.style.SUCCESS('Successfully seeded database'))
