from django.contrib.auth.models import AbstractUser
from django.db import models
from cloudinary.models import CloudinaryField


class User(AbstractUser):

    profile_image = CloudinaryField(
        "profile_image",
        blank=True,
        null=True
    )

    def __str__(self):
        return self.username