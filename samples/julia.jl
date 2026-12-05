using LinearAlgebra
import Base: show

# comment
"""
    area(r)

Return the area of a circle.
"""
function area(r::Float64)::Float64
    r < 0 && throw(DomainError(r, "negative"))
    return π * r^2
end

struct Point{T<:Real}
    x::T
end

const N = 10
xs = [i^2 for i in 1:N if isodd(i)]
println("sum = $(sum(xs)), max = $N\n", 0x1f, 1e-3, true, nothing, :sym)
@time sort!(xs; rev=true)
