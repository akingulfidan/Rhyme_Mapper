import os
from importlib.metadata import version
from pathlib import Path

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from phonemizer.separator import Separator
from pydantic import BaseModel

from rhyme_mapper.effects import check_perfect_rhyme
from rhyme_mapper.graph import (
    generate_effect_graph,
    return_effect_instance_array_serialized,
)
from rhyme_mapper.phonemization import (
    generate_word_array,
    get_available_languages,
    init_backend,
    phonemize_text,
)

__version__ = version("rhyme_mapper")
BASE_DIR = Path(__file__).resolve().parent
FRONTEND_DIR = BASE_DIR / "static"
app = FastAPI()

separator = Separator(phone=" ", word=None)


class userInput(BaseModel):
    selected_lang: str
    input_text: str
    effects: list[str]
    backend: str

@app.get("/api/lang")
async def get_supported_langs():
    return get_available_languages()


@app.post("/api/generate")
async def generate_phoneme_graph(user_input: userInput):

    backend = init_backend(user_input.selected_lang, user_input.backend)
    word_array = generate_word_array(user_input.input_text)
    lexicon = phonemize_text(word_array, backend, separator)
    effect_graph = generate_effect_graph(check_perfect_rhyme, word_array, lexicon)
    instance_graphs = return_effect_instance_array_serialized(effect_graph)

    data = {"lexicon": lexicon, "wordArray": word_array, "instanceGraphs": instance_graphs}

    return data


@app.get("/api/version")
async def get_version():
    return __version__


SERVE_FRONTEND = os.getenv("SERVE_FRONTEND", "true").lower() == "true"
if SERVE_FRONTEND:
    app.mount("/", StaticFiles(directory=FRONTEND_DIR, html=True), name="frontend")
