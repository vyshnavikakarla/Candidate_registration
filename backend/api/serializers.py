from rest_framework import serializers
from .models import Candidate, Education, Experience, Skill, Language

class EducationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Education
        fields = "__all__"
        extra_kwargs = {"user": {"required": False}}

class ExperienceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Experience
        fields = "__all__"
        extra_kwargs = {"user": {"required": False}}

class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = "__all__"
        extra_kwargs = {"user": {"required": False}}

class LanguageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Language
        fields = "__all__"
        extra_kwargs = {"user": {"required": False}}

class CandidateSerializer(serializers.ModelSerializer):
    educations = EducationSerializer(many=True, required=False)
    experiences = ExperienceSerializer(many=True, required=False)
    skills = SkillSerializer(many=True, required=False)
    languages = LanguageSerializer(many=True, required=False)

    class Meta:
        model = Candidate
        fields = "__all__"

    def create(self, validated_data):
        print("Inside serializer create:", validated_data)

        educations_data = validated_data.pop("educations", [])
        experiences_data = validated_data.pop("experiences", [])
        skills_data = validated_data.pop("skills", [])
        languages_data = validated_data.pop("languages", [])

        candidate= Candidate.objects.create(**validated_data)
    



        for edu in educations_data:
            Education.objects.create(user=candidate, **edu)
        for exp in experiences_data:
            Experience.objects.create(user=candidate, **exp)
        for skill in skills_data:
            Skill.objects.create(user=candidate, **skill)
        for lang in languages_data:
            Language.objects.create(user=candidate, **lang)

        return candidate
