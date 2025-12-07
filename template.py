
class PromptTemplate:
    CATEGORY = "Prompting"

    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "prompt": ("STRING", {"multiline": True, "default": ""}),
            }
        }

    RETURN_TYPES = ("STRING",)
    RETURN_NAMES = ("Prompt Template",)
    FUNCTION = "create_template"

    def create_template(self, prompt):
        return [prompt]
