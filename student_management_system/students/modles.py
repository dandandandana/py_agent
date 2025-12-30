from django.db import models
from django.contrib.auth.models import   AbstractUser
class CustomUser(AbstractUser):
    is_admin =models.BooleanFiled(default = False)
    phone = models.CharField(max_length=20,blank=True,null=True)
    department = models.CharField(max_length=100,blank=True,null=True)
    def __str__(self):
        return self.username
    class Meta:
        db_table = "auth_user"
class Student(models.Model):
    GENDER_CHOICES = (('M','男'),('F','女'),('O','其他'))
    student_id = models.CharField(max_length=20,unique=True,verbose_name='学号')
    first_name = models.CharField(max_length=100,verbose_name='名字')
    def __str__(self):
        return f"{self.first_name}"
    class Meta:
        db_table = 'student'
        ordering = ['first_name']
        verbose_name = '学生'
        verbose_name_plural = ' 学生信息'