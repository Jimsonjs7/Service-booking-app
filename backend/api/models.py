from django.db import models

class Category(models.Model):
    name = models.CharField(max_length=100)
    iconUrl = models.URLField(max_length=500)
    description = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.name

class Tasker(models.Model):
    name = models.CharField(max_length=100)
    profilePicUrl = models.URLField(max_length=500, blank=True, null=True)
    rating = models.FloatField(default=0.0)
    bio = models.TextField(blank=True, null=True)
    # Using ForeignKey for better data integrity, but will serialize as categoryName
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='taskers', blank=True, null=True)
    
    # Asset fields
    asset_type = models.CharField(max_length=100, blank=True, null=True)
    asset_model = models.CharField(max_length=100, blank=True, null=True)
    asset_color = models.CharField(max_length=50, blank=True, null=True)
    asset_identifier = models.CharField(max_length=100, blank=True, null=True)
    asset_summary = models.TextField(blank=True, null=True)

    @property
    def categoryName(self):
        return self.category.name if self.category else None

    def __str__(self):
        return self.name

class Trip(models.Model):
    tasker = models.ForeignKey(Tasker, on_delete=models.CASCADE, related_name='trips')
    description = models.CharField(max_length=255) # e.g. "Completed trip to JFK"
    date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.tasker.name} - {self.description}"

class Booking(models.Model):
    # For now, just storing userId as integer since we might not have full Auth User sync yet
    userId = models.IntegerField() 
    tasker = models.ForeignKey(Tasker, on_delete=models.CASCADE)
    categoryName = models.CharField(max_length=100, blank=True, null=True) # Payload sends 'category' string
    pickupLocation = models.CharField(max_length=255)
    dropLocation = models.CharField(max_length=255, blank=True, null=True)
    instructions = models.TextField(blank=True, null=True)
    scheduledTime = models.CharField(max_length=100) # Frontend sends string, keeping as CharField for flexibility or DateTime

    def __str__(self):
        return f"Booking for {self.tasker.name} by User {self.userId}"

class Issue(models.Model):
    tasker = models.ForeignKey(Tasker, on_delete=models.CASCADE)
    issueDescription = models.TextField()
    reported_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Issue with {self.tasker.name}"
