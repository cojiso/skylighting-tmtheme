-- comment
local json = require("json")

--[[ block
comment ]]
local function area(r)
  if r < 0 then
    error("negative: " .. tostring(r))
  end
  return math.pi * r ^ 2
end

local t = { x = 1, ["y"] = 2.5, nil, true }
for i, v in ipairs(t) do
  print(i, v, #t, not v)
end
