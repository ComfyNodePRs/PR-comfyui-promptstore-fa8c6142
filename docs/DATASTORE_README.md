# YAML Datastore for ComfyUI Prompt Store

A YAML-based datastore for managing prompt categories and prompts in the ComfyUI Prompt Store custom node.

## Features

- **Category Management**: Create, list, and remove prompt categories
- **Prompt Management**: Add, remove, and list prompts within categories
- **Persistent Storage**: Automatically saves changes to YAML file
- **In-Memory Operations**: Fast access with automatic file synchronization
- **Error Handling**: Graceful handling of file I/O errors
- **Duplicate Prevention**: Prevents duplicate categories and prompts

## Usage

### Basic Usage

```python
from service.datastore import YamlDatastore

# Initialize with a YAML file
datastore = YamlDatastore('prompts.yaml')

# Create categories
datastore.create_category('fantasy')
datastore.create_category('sci-fi')

# Add prompts to categories
datastore.add_prompt('fantasy', 'A magical forest with glowing mushrooms')
datastore.add_prompt('fantasy', 'A dragon soaring over ancient ruins')
datastore.add_prompt('sci-fi', 'A futuristic city with flying cars')

# Get all categories
categories = datastore.get_categories()
print(categories)  # ['fantasy', 'sci-fi']

# Get prompts for a category
fantasy_prompts = datastore.get_prompts('fantasy')
print(fantasy_prompts)  # ['A magical forest with glowing mushrooms', 'A dragon soaring over ancient ruins']
```

### API Reference

#### Constructor
- `YamlDatastore(yaml_file: str)` - Initialize with path to YAML file

#### Category Methods
- `get_categories() -> List[str]` - Get list of all categories
- `create_category(category: str) -> bool` - Create new category (returns False if exists)
- `remove_category(category: str) -> bool` - Remove category and all its prompts
- `category_exists(category: str) -> bool` - Check if category exists

#### Prompt Methods
- `get_prompts(category: str) -> List[str]` - Get all prompts in a category
- `add_prompt(category: str, prompt: str) -> bool` - Add prompt to category
- `remove_prompt(category: str, prompt: str) -> bool` - Remove prompt from category
- `prompt_exists(category: str, prompt: str) -> bool` - Check if prompt exists

#### Utility Methods
- `get_all_data() -> Dict` - Get complete datastore contents

## YAML File Structure

The datastore uses the following YAML structure:

```yaml
categories:
  - fantasy
  - sci-fi
  - nature

fantasy:
  - A magical forest with glowing mushrooms
  - A dragon soaring over ancient ruins

sci-fi:
  - A futuristic city with flying cars
  - A space station orbiting a distant planet

nature:
  - A peaceful lake surrounded by mountains
```

## Requirements

- Python 3.6+
- PyYAML (`pip install pyyaml`)

## Error Handling

- The datastore gracefully handles missing files (creates new ones)
- Invalid YAML files are treated as empty
- File I/O errors are logged but don't crash the application
- Operations on non-existent categories return False

## Thread Safety

The current implementation is not thread-safe. If you need concurrent access, consider adding appropriate locking mechanisms.

## Examples

See `usage_example.py` and `test_datastore.py` for complete working examples.
