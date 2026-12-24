import importlib.resources  # noqa: F401

from phonemizer.backend import EspeakBackend
from phonemizer.punctuation import Punctuation
from phonemizer.separator import Separator


def init_backend(language: str, backend: str) -> EspeakBackend:
    """
    Initializes Phonemization Backend for selected language
    """

    if backend == "espeak":
        backend = EspeakBackend(language, with_stress=True)

    return backend


def get_available_languages() -> list[str]:
    """
    Return supported languages for the selected backend
    """

    return EspeakBackend.supported_languages()


def generate_word_array(text: str) -> list[list[str]]:
    """
    Remove punctiation and tokenize lines
    """
    lines = []
    for line in text.splitlines():
        line = Punctuation(';:,.!"”?()-—/').remove(line)
        line = [word.lower() for word in line.split()]
        lines.append(line)

    return lines


def phonemizeWord(
    word: str, backend: EspeakBackend, separator: Separator
) -> tuple[str, ...]:
    """
    Phonemizatizes a word using the passed backend and returns a tuple of phonmes
    """
    phones = backend.phonemize([word], separator=separator, strip=True)
    phones = tuple(phone for phone in phones[0].split(" "))

    return phones


def phonemize_text(
    word_array: list[list[str]],
    backend: EspeakBackend,
    separator: Separator,
) -> dict[str, tuple[str, ...]]:
    """
    Phonemizatizes all the words in the word array returns a lexicon of word to phonemes
    """
    word_array_flat = [word for line in word_array for word in line]
    words = set(word_array_flat)

    lexicon = {word: phonemizeWord(word, backend, separator) for word in words}

    return lexicon
