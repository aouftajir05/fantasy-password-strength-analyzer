"""
===========================================
Professional Password Strength Analyzer
checker.py

Version : 2.0
Author  : Aouf Tajir
===========================================
"""

import re


class PasswordAnalyzer:
    """
    Professional Password Analyzer
    """

    def __init__(self, password: str):

        self.password = password

        self.score = 0

        self.level = "Unknown"

        self.suggestions = []

        self.result = {}

    # =====================================
    # MAIN ANALYSIS
    # =====================================

    def analyze(self):

        self.check_length()

        self.check_uppercase()

        self.check_lowercase()

        self.check_numbers()

        self.check_special_characters()

        self.check_repeated_characters()

        self.calculate_level()

        self.prepare_result()

        return self.result

    # =====================================
    # LENGTH
    # =====================================

    def check_length(self):

        length = len(self.password)

        if length >= 16:

            self.score += 30

        elif length >= 12:

            self.score += 25

        elif length >= 8:

            self.score += 15

        else:

            self.score += 5

            self.suggestions.append(
                "Use at least 12 characters for better security."
            )

    # =====================================
    # UPPERCASE
    # =====================================

    def check_uppercase(self):

        if re.search(r"[A-Z]", self.password):

            self.score += 10

        else:

            self.suggestions.append(
                "Add at least one uppercase letter."
            )

    # =====================================
    # LOWERCASE
    # =====================================

    def check_lowercase(self):

        if re.search(r"[a-z]", self.password):

            self.score += 10

        else:

            self.suggestions.append(
                "Add at least one lowercase letter."
            )

    # =====================================
    # NUMBERS
    # =====================================

    def check_numbers(self):

        pass

    # =====================================
    # SPECIAL CHARACTERS
    # =====================================

    def check_special_characters(self):

        pass

    # =====================================
    # REPEATED CHARACTERS
    # =====================================

    def check_repeated_characters(self):

        pass

    # =====================================
    # LEVEL CALCULATION
    # =====================================

    def calculate_level(self):

        if self.score >= 80:

            self.level = "Legendary Fortress"

        elif self.score >= 60:

            self.level = "Strong"

        elif self.score >= 40:

            self.level = "Medium"

        elif self.score >= 20:

            self.level = "Weak"

        else:

            self.level = "Very Weak"

    # =====================================
    # FINAL RESULT
    # =====================================

    def prepare_result(self):

        self.result = {

            "password": self.password,

            "score": self.score,

            "level": self.level,

            "suggestions": self.suggestions

        }


# =========================================
# TESTING
# =========================================

if __name__ == "__main__":

    password = input("Enter Password : ")

    analyzer = PasswordAnalyzer(password)

    result = analyzer.analyze()

    print("\n========== PASSWORD ANALYSIS ==========\n")

    for key, value in result.items():

        print(f"{key} : {value}")