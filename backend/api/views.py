from rest_framework.views import APIView
from rest_framework.parsers import MultiPartParser, FormParser ,JSONParser
from rest_framework.response import Response
from rest_framework import status
from .serializers import CandidateSerializer
import json

class RegisterCandidateView(APIView):
    parser_classes = [MultiPartParser, FormParser,JSONParser]

    def post(self, request):
        data = request.data.copy()

        # Parse JSON fields sent as strings
        for field in ["educations", "experiences", "skills", "languages"]:
            json_str = data.get(field, "[]")
            try:
                data[field] = json.loads(json_str)
            except json.JSONDecodeError:
                return Response(
                    {"detail": f"Invalid JSON for field '{field}'"},
                    status=status.HTTP_400_BAD_REQUEST
                )
        if "educations" in data and isinstance(data["educations"],str):
            data["educations"]=json.loads(data["educations"],str)
        if "experiences" in data and isinstance(data["experiences"],str):
            data["experiences"]=json.loads(data["experiences"],str)

        if "skills" in data and isinstance(data["skills"],str):
            data["skills"]=json.loads(data["skills"],str)
        if "languges" in data and isinstance(data["languages"],str):
            data["languages"]=json.loads(data["languages"],str)




        serializer = CandidateSerializer(data=data)
        if serializer.is_valid():
            candidate = serializer.save()
            return Response(
                {"success": True, "membership_id": candidate.membership_id},
                status=status.HTTP_201_CREATED,
            )
        else:
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
