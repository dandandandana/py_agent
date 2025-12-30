ascii_codes = [117, 98, 99, 116, 106, 123, 98, 111, 98, 54, 83, 58]

message = ""
for code in ascii_codes:
    message += chr(code)

print(message)
