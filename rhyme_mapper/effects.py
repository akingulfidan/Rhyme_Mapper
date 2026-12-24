# utils

def stress_to_end(
    phones: tuple[str, ...],
    primaryStressMarker: str = "ˈ",
    secondaryStressMarker: str = "ˌ",
) -> tuple[str, ...]:

    for phone in reversed(phones):
        if primaryStressMarker in phone:
            index = phones.index(phone)
            return phones[index:]

    for phone in reversed(phones):
        if secondaryStressMarker in phone:
            index = phones.index(phone)
            return phones[index:]


# Perfect Rhyme

def check_perfect_rhyme(word1: str, word2: str, lexicon) -> bool:

    phones1 = lexicon[word1]
    phones2 = lexicon[word2]
    
    return bool(
        stress_to_end(phones1) == stress_to_end(phones2) and stress_to_end(phones1)
    )
