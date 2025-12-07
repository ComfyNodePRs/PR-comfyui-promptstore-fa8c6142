from .selector import PromptSelector
from .template import PromptTemplate
from .service.api import api_loader

WEB_DIRECTORY = "js"

NODE_CLASS_MAPPINGS = {
    "Prompt Selector" : PromptSelector,
    "Prompt Template" : PromptTemplate,
}

NODE_DISPLAY_NAME_MAPPINGS = {
    "Prompt Selector": "Prompt Selector",
    "Prompt Template": "Prompt Template",
}

MANIFEST = {
    "name": "Prompt Store",
    "version": (0, 1, 0),
    "author": "MrWHO",
    "project": "https://github.com/mrwho/comfy-prompt",
    "description": "Set of nodes to store, select and use reoccuring prompts.",
}
