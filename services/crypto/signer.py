import os
from typing import Tuple
from cryptography.hazmat.primitives.asymmetric import rsa, padding
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.exceptions import InvalidSignature

KEY_DIR = "forensic_keys"
PRIVATE_KEY_PATH = os.path.join(KEY_DIR, "examiner_private.pem")
PUBLIC_KEY_PATH = os.path.join(KEY_DIR, "examiner_public.pem")

class ForensicSigner:
    """
    Manages RSA-4096 court-grade digital signatures for Section 63 BSA certificates and PDF reports.
    """

    @classmethod
    def ensure_keys_exist(cls) -> Tuple[rsa.RSAPrivateKey, rsa.RSAPublicKey]:
        os.makedirs(KEY_DIR, exist_ok=True)
        if os.path.exists(PRIVATE_KEY_PATH) and os.path.exists(PUBLIC_KEY_PATH):
            with open(PRIVATE_KEY_PATH, "rb") as key_file:
                private_key = serialization.load_pem_private_key(
                    key_file.read(),
                    password=None
                )
            with open(PUBLIC_KEY_PATH, "rb") as key_file:
                public_key = serialization.load_pem_public_key(key_file.read())
            return private_key, public_key

        # Generate fresh RSA-4096 key pair
        private_key = rsa.generate_private_key(
            public_exponent=65537,
            key_size=4096
        )
        public_key = private_key.public_key()

        # Save private key
        pem_private = private_key.private_bytes(
            encoding=serialization.Encoding.PEM,
            format=serialization.PrivateFormat.PKCS8,
            encryption_algorithm=serialization.NoEncryption()
        )
        with open(PRIVATE_KEY_PATH, "wb") as f:
            f.write(pem_private)

        # Save public key
        pem_public = public_key.public_bytes(
            encoding=serialization.Encoding.PEM,
            format=serialization.PublicFormat.SubjectPublicKeyInfo
        )
        with open(PUBLIC_KEY_PATH, "wb") as f:
            f.write(pem_public)

        return private_key, public_key

    @classmethod
    def sign_bytes(cls, data: bytes) -> str:
        """
        Signs arbitrary binary data (or file content) with RSA-PSS SHA-256. Returns hex signature.
        """
        private_key, _ = cls.ensure_keys_exist()
        signature = private_key.sign(
            data,
            padding.PSS(
                mgf=padding.MGF1(hashes.SHA256()),
                salt_length=padding.PSS.MAX_LENGTH
            ),
            hashes.SHA256()
        )
        return signature.hex()

    @classmethod
    def sign_file(cls, filepath: str) -> str:
        with open(filepath, "rb") as f:
            content = f.read()
        return cls.sign_bytes(content)

    @classmethod
    def verify_signature(cls, data: bytes, hex_signature: str) -> bool:
        _, public_key = cls.ensure_keys_exist()
        try:
            signature_bytes = bytes.fromhex(hex_signature)
            public_key.verify(
                signature_bytes,
                data,
                padding.PSS(
                    mgf=padding.MGF1(hashes.SHA256()),
                    salt_length=padding.PSS.MAX_LENGTH
                ),
                hashes.SHA256()
            )
            return True
        except (InvalidSignature, ValueError):
            return False

    @classmethod
    def get_public_key_pem(cls) -> str:
        _, public_key = cls.ensure_keys_exist()
        pem = public_key.public_bytes(
            encoding=serialization.Encoding.PEM,
            format=serialization.PublicFormat.SubjectPublicKeyInfo
        )
        return pem.decode("utf-8")
