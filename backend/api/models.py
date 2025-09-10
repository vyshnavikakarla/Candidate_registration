from django.db import models
from django.utils.timezone import now

class Candidate(models.Model):
    membership_id = models.CharField(
        max_length=20,
        unique=True,
        editable=False,
        null=True,
        blank=True
    )

    def save(self, *args, **kwargs):
        if not self.membership_id:
            super().save(*args, **kwargs)
            self.membership_id = f"SOCRP{now().year}{str(self.id).zfill(4)}"
            super().save(update_fields=["membership_id"])
        else:
            super().save(*args, **kwargs)

    name = models.CharField(max_length=200)
    dob = models.DateField()
    gender = models.CharField(max_length=20)
    contact = models.CharField(max_length=20)
    email = models.EmailField(unique=True)
    address = models.TextField()
    city = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    country = models.CharField(max_length=100)
    pin = models.CharField(max_length=10)
    profile_photo = models.ImageField(upload_to="uploads/photos/", null=True, blank=True)
    resume = models.FileField(upload_to="uploads/resumes/", null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name} ({self.membership_id})"

class Education(models.Model):
    user = models.ForeignKey(Candidate, related_name="educations", on_delete=models.CASCADE)
    degree = models.CharField(max_length=100)
    institution = models.CharField(max_length=200)
    year = models.CharField(max_length=10)
    grade = models.CharField(max_length=50)

class Experience(models.Model):
    user = models.ForeignKey(Candidate, related_name="experiences", on_delete=models.CASCADE)
    company = models.CharField(max_length=200)
    designation = models.CharField(max_length=100)
    start_date = models.DateField()
    end_date = models.DateField()
    skills = models.TextField()

class Skill(models.Model):
    user = models.ForeignKey(Candidate, related_name="skills", on_delete=models.CASCADE)
    skill_name = models.CharField(max_length=100)

class Language(models.Model):
    user = models.ForeignKey(Candidate, related_name="languages", on_delete=models.CASCADE)
    language = models.CharField(max_length=50)
    proficiency = models.CharField(max_length=50)

