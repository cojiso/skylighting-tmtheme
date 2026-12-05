library(dplyr)
# comment
f <- function(x, n = 1L) {
  if (is.null(x)) return(NA)
  y <- x$col + 2.5e3 + 0x1F
  paste0("a\n", sum(y), TRUE)
}
df |> filter(a > 1) %>% mutate(b = a * 2)
