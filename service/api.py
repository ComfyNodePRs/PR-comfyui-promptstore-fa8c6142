import json
from server import PromptServer  # type: ignore
from aiohttp import web
import logging
from .datastore import YamlDatastore

routes = PromptServer.instance.routes
prompt_store = YamlDatastore.get_instance()

ROUTE_PREFIX = "/comfyui-promptstore"

logger = logging.getLogger("comfyui-promptstore.api")

@routes.post(f"{ROUTE_PREFIX}/category")
async def create_category(request):
    request_data = await request.json()
    logger.info(f"Received category creation request: {json.dumps(dict(request_data.copy()))}")
    category = request_data.get("category", None)
    if not category:
        logger.warning("Category name is required but not provided")
        return web.json_response({"result": "Category name is required"}, status=400)
    if prompt_store.create_category(category):
        logger.info(f"Category created successfully: {category}")
        return web.json_response(
            {
                "result": "Category created successfully",
                "categories": prompt_store.get_categories(),
            }
        )
    else:
        logger.warning(f"Category creation failed, already exists: {category}")
        return web.json_response(
            {
                "result": "Category already exists",
                "categories": prompt_store.get_categories(),
            },
            status=400,
        )


@routes.get(f"{ROUTE_PREFIX}/categories")
async def get_categories(request):
    """Get all prompt categories."""
    logger.info("Fetching all prompt categories")
    categories = prompt_store.get_categories()
    return web.json_response({"categories": categories})


@routes.delete(f"{ROUTE_PREFIX}/category/{{category}}")
async def delete_category(request):
    category = request.match_info.get("category")
    if not category:
        logger.warning("Category name is required but not provided")
        return web.json_response({"result": "Category name is required"}, status=400)

    logger.info(f"Attempting to delete category: {category}")
    if prompt_store.remove_category(category):
        logger.info(f"Category deleted successfully: {category}")
        return web.json_response(
            {
                "result": "Category deleted successfully",
                "categories": prompt_store.get_categories(),
            }
        )
    else:
        logger.warning(f"Category deletion failed, does not exist: {category}")
        return web.json_response(
            {
                "result": "Category does not exist",
                "categories": prompt_store.get_categories(),
            },
            status=400,
        )


@routes.get(f"{ROUTE_PREFIX}/prompts/{{category}}")
async def get_prompt_titles(request):
    """Get all prompt titles for a category."""
    category = request.match_info.get("category")
    logger.info(f"Fetching prompt titles for category: {category}")
    if not category:
        logger.warning("Category name is required but not provided")
        return web.json_response({"result": "Category name is required"}, status=400)

    titles = prompt_store.get_prompt_titles(category)
    return web.json_response({"category": category, "titles": titles})


@routes.get(f"{ROUTE_PREFIX}/prompt/{{category}}/{{title}}")
async def get_prompt(request):
    """Get a specific prompt by category and title."""
    category = request.match_info.get("category")
    title = request.match_info.get("title")
    logger.info(f"Fetching prompt '{title}' from category '{category}'")
    if not category or not title:
        logger.warning("Category and title are required but not provided")
        return web.json_response(
            {"result": "Category and title are required"}, status=400
        )

    prompt = prompt_store.get_prompt(category, title)
    if prompt is None:
        logger.warning(f"Prompt not found: category='{category}', title='{title}'")
        return web.json_response({"result": "Prompt not found"}, status=404)

    return web.json_response({"category": category, "title": title, "prompt": prompt})


@routes.post(f"{ROUTE_PREFIX}/prompt")
async def add_prompt(request):
    """Add a new prompt to a category."""
    logger.info("Received request to add a new prompt")
    request_data = await request.json()
    category = request_data.get("category")
    title = request_data.get("title")
    prompt = request_data.get("prompt")

    if not category or not title or not prompt:
        logger.warning("Category, title, and prompt are required but not provided")
        return web.json_response(
            {"result": "Category, title, and prompt are required"}, status=400
        )

    if prompt_store.add_prompt(category, title, prompt):
        logger.info(f"Prompt added successfully: category='{category}', title='{title}'")
        return web.json_response(
            {
                "result": "Prompt added successfully",
                "category": category,
                "title": title,
                "prompts": prompt_store.get_prompt_titles(category),
            }
        )
    else:
        return web.json_response(
            {
                "result": "Failed to add prompt. Category may not exist or title may already be used."
            },
            status=400,
        )


@routes.put(f"{ROUTE_PREFIX}/prompt/{{category}}/{{title}}")
async def update_prompt(request):
    """Update an existing prompt."""
    category = request.match_info.get("category")
    title = request.match_info.get("title")
    request_data = await request.json()
    new_prompt = request_data.get("prompt")
    logger.info(f"Received request to update prompt: category='{category}', title='{title}'")
    if not category or not title or not new_prompt:
        logger.warning("Category, title, and prompt are required but not provided")
        return web.json_response(
            {"result": "Category, title, and prompt are required"}, status=400
        )

    if prompt_store.update_prompt(category, title, new_prompt):
        logger.info(f"Prompt updated successfully: category='{category}', title='{title}'")
        return web.json_response(
            {
                "result": "Prompt updated successfully",
                "category": category,
                "title": title,
                "prompts": prompt_store.get_prompt_titles(category),
            }
        )
    else:
        logger.warning(f"Prompt update failed: category='{category}', title='{title}'")
        return web.json_response(
            {"result": "Failed to update prompt. Category or title may not exist."},
            status=404,
        )


@routes.patch(f"{ROUTE_PREFIX}/prompt/{{category}}/{{title}}")
async def rename_prompt(request):
    """Rename a prompt title."""
    category = request.match_info.get("category")
    old_title = request.match_info.get("title")
    request_data = await request.json()
    new_title = request_data.get("new_title")
    logger.info(f"Received request to rename prompt: category='{category}', old_title='{old_title}', new_title='{new_title}'")
    if not category or not old_title or not new_title:
        logger.warning("Category, current title, and new title are required but not provided")
        return web.json_response(
            {"result": "Category, current title, and new title are required"},
            status=400,
        )

    if prompt_store.rename_prompt(category, old_title, new_title):
        logger.info(f"Prompt renamed successfully: category='{category}', old_title='{old_title}', new_title='{new_title}'")
        return web.json_response(
            {
                "result": "Prompt renamed successfully",
                "category": category,
                "old_title": old_title,
                "new_title": new_title,
            }
        )
    else:
        logger.warning(f"Prompt rename failed: category='{category}', old_title='{old_title}', new_title='{new_title}'")
        return web.json_response(
            {
                "result": "Failed to rename prompt. Category/title may not exist or new title may be taken."
            },
            status=400,
        )


@routes.delete(f"{ROUTE_PREFIX}/prompt/{{category}}/{{title}}")
async def delete_prompt(request):
    """Delete a prompt by category and title."""
    category = request.match_info.get("category")
    title = request.match_info.get("title")
    logger.info(f"Received request to delete prompt: category='{category}', title='{title}'")
    if not category or not title:
        logger.warning("Category and title are required but not provided")
        return web.json_response(
            {"result": "Category and title are required"}, status=400
        )

    if prompt_store.remove_prompt(category, title):
        logger.info(f"Prompt deleted successfully: category='{category}', title='{title}'")
        return web.json_response(
            {
                "result": "Prompt deleted successfully",
                "category": category,
                "title": title,
            }
        )
    else:
        logger.warning(f"Prompt delete failed: category='{category}', title='{title}'")
        return web.json_response(
            {"result": "Failed to delete prompt. Category or title may not exist."},
            status=404,
        )


def api_loader():
    """
    Load the API routes into the PromptServer instance.
    This function is called when the server starts to ensure all routes are registered.
    """
    PromptServer.instance.add_routes(routes)
    logger.info("Prompt Store API routes loaded successfully.")