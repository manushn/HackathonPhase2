import os
import json
import firebase_admin
from firebase_admin import credentials, auth
from dotenv import load_dotenv

load_dotenv()

firebase_credentials = os.getenv("FIREBASE_CREDENTIALS")

if not firebase_credentials:
    raise Exception("FIREBASE_CREDENTIALS not found in environment variables")

# Convert string JSON → dictionary
cred_dict = json.loads(firebase_credentials)

# Initialize Firebase using dictionary
cred = credentials.Certificate(cred_dict)
firebase_admin.initialize_app(cred)


def verify_token(id_token):
    decoded_token = auth.verify_id_token(id_token)
    return decoded_token
