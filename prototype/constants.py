"""
===========================================
Professional Password Strength Analyzer
constants.py

Author  : Aouf Tajir
Version : 1.0
===========================================
"""

# ==========================================
# PASSWORD LENGTH
# ==========================================

MIN_PASSWORD_LENGTH = 8
RECOMMENDED_PASSWORD_LENGTH = 12
MAX_PASSWORD_LENGTH = 64


# ==========================================
# SCORE WEIGHTS
# Total = 100
# ==========================================

LENGTH_SCORE = 25
UPPERCASE_SCORE = 10
LOWERCASE_SCORE = 10
NUMBER_SCORE = 10
SPECIAL_CHARACTER_SCORE = 15
VARIETY_SCORE = 10
PATTERN_SCORE = 10
ENTROPY_SCORE = 10


# ==========================================
# PASSWORD LEVELS
# ==========================================

LEVELS = {
    (0, 20): "Very Weak",
    (21, 40): "Weak",
    (41, 60): "Medium",
    (61, 80): "Strong",
    (81, 100): "Legendary Fortress"
}


# ==========================================
# SHIELDS
# ==========================================

SHIELDS = {
    "Very Weak": "wooden",
    "Weak": "iron",
    "Medium": "gold",
    "Strong": "diamond",
    "Legendary Fortress": "legendary"
}


# ==========================================
# SPECIAL CHARACTERS
# ==========================================

SPECIAL_CHARACTERS = r"!@#$%^&*()_-+=[]{}|\\:;\"'<>,.?/~`"


# ==========================================
# COMMON PASSWORDS
# (Basic list - full database later)
# ==========================================

COMMON_PASSWORDS = {

    "password",
    "password123",
    "123456",
    "12345678",
    "123456789",
    "1234567890",
    "admin",
    "administrator",
    "root",
    "qwerty",
    "abc123",
    "welcome",
    "letmein",
    "login",
    "test",
    "guest",
    "user",
    "iloveyou",
    "monkey",
    "dragon",
    "football",
    "baseball",
    "master",
    "hello",
    "freedom",
    "trustno1"

}


# ==========================================
# KEYBOARD PATTERNS
# ==========================================

KEYBOARD_PATTERNS = [

    "qwerty",
    "asdf",
    "zxcv",
    "1234",
    "12345",
    "123456",
    "abcd",
    "abc123"

]


# ==========================================
# REPEATED CHARACTER LIMIT
# ==========================================

MAX_REPEATED_CHARACTERS = 3


# ==========================================
# PASSWORD MESSAGES
# ==========================================

MESSAGES = {

    "Very Weak":
        "Your fortress is vulnerable. Strengthen it immediately.",

    "Weak":
        "Your password needs significant improvement.",

    "Medium":
        "Decent password, but stronger protection is recommended.",

    "Strong":
        "Your fortress is well protected.",

    "Legendary Fortress":
        "Outstanding! Your fortress is extremely secure."

}