import re

var_pattern = re.compile(r'\$\{(\w+)(?::([^}]+))?\}')
at_pattern = re.compile(r'@{(\w+)}')

# Interpolation Criteria:
# 
# the function is called with: interpolate(initial, text) and it will do the following:
#
# - if text containts the string '{}' then it will replace that with the initial string
# - if text contains the string '${var}' where 'var' is a string it will look in initial for '${var:value}' patterns and replace '${var}' with 'value' in text, it will also replace '${var:value}' with 'value' in text
# - if text contains the string '@{var}' where 'var' is a string it will look in initial for '@{var}' patterns and replace '@{var}' with initial in text and return that
# - if no patterns are found it will return text unchanged
# - if the variables in initial are not found in text they will be ignored and left as is
#
# Examples:
# interpolate("No patterns here.", "Just a normal string.")
# returns "Just a normal string."
#
# interpolate("Hello, my name is ${name:John}.", "You said: {} - How are you ${name}?")
# returns "You said: Hello, my name is John. - How are you John?"
#
# interpolate("This is a test @{inline} of inlining.", "@{inline} that shows the power")
# returns "This is a test that shows the power of inlining."
#
# interpolate("The number is ${value:42}. @{showme}", "@{showme} ${value} is the answer to everything!.")
# returns "The number is 42. 42 is the answer to everything!."
#
# interpolate("No matching vars ${foo:bar}.", "{} This has ${baz} and @{qux}.")
# returns "No matching vars ${foo:bar}. This has ${baz} and @{qux}."
#
# interpolate("Multiple ${var1:one} and ${var2:two}.", "Values: ${var1}, ${var2}, and @{var3}.")
# returns "Values: one, two, and @{var3}."
#
# interpolate("Testing @{a} and @{b}.", "@{a} 'Only a defined.'")
# returns "Testing 'Only a defined' and @{b}" 
def interpolate(initial, text):
    # Step 1: Extract variable definitions from the initial string.
    dollar_vars = {var: val for var, val in var_pattern.findall(initial) if val}
    at_vars_in_initial = at_pattern.findall(initial)
    vars_in_text = set(m.group(1) for m in var_pattern.finditer(text))

    result = text
    at_substitution_done = False

    # Step 2: Handle the special @{var} structural substitution first.
    # We only act on the first valid @{var} found in the text.
    first_at_in_text = next(at_pattern.finditer(text), None)
    if first_at_in_text:
        var = first_at_in_text.group(1)
        if var in at_vars_in_initial:
            at_substitution_done = True
            
            # This logic recombines the strings around the @{var} placeholder.
            initial_parts = re.split(r'@\{' + re.escape(var) + r'\}', initial, 1)
            text_parts = re.split(r'@\{' + re.escape(var) + r'\}', text, 1)
            
            part_A = initial_parts[0]
            part_B = initial_parts[1]
            part_C = text_parts[1].strip()

            result = f"{part_A}{part_C}{part_B}"

    # Step 3: Handle {} expansion, but only if an @-substitution did not happen.
    if not at_substitution_done and '{}' in result:
        initial_processed = initial
        # Only resolve ${var:value} patterns for variables that are referenced in the text.
        for var, value in dollar_vars.items():
            if var in vars_in_text:
                initial_processed = re.sub(r'\$\{' + re.escape(var) + r':[^}]+\}', value, initial_processed)
        result = result.replace('{}', initial_processed)

    # Step 4: Resolve all ${var} patterns throughout the entire result string.
    # Only substitute variables that are referenced in the original text.
    def repl(match):
        var = match.group(1)
        # If the variable was defined in initial AND referenced in text, substitute its value.
        if var in dollar_vars and var in vars_in_text:
            return dollar_vars[var]
        # Otherwise, leave the pattern untouched (e.g., ${unresolved}).
        return match.group(0)

    result = var_pattern.sub(repl, result)

    return result