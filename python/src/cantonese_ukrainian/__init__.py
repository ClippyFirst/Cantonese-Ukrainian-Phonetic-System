"""Experimental Cantonese phonological adapters, separate from the Mandarin package."""
from .ipa import jyutping_syllable_to_ipa, parse_jyutping_syllable
from .ukrainian import transcribe_ipa_syllable, transcribe_jyutping_syllable
from .text import transcribe_cantonese_text

__all__ = ["jyutping_syllable_to_ipa", "parse_jyutping_syllable", "transcribe_ipa_syllable", "transcribe_jyutping_syllable", "transcribe_cantonese_text"]
