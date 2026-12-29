const code = `// Filter shops within X km of a coordinate
public function scopeNearby($query, float $lat, float $lng, float $km = 5)
{
    $latRange = $km / 111;
    $lngRange = $km / (111 * max(cos(deg2rad($lat)), 0.01));

    // $distanceSql holds the great-circle formula

    return $query
        ->whereNotNull('latitude')
        ->whereNotNull('longitude')
        ->whereBetween('latitude', [$lat - $latRange, $lat + $latRange])
        ->whereBetween('longitude', [$lng - $lngRange, $lng + $lngRange])
        ->selectRaw("shops.*, {$distanceSql} AS distance", [$lat, $lng, $lat])
        ->whereRaw("{$distanceSql} <= ?", [$lat, $lng, $lat, $km])
        ->orderBy('distance');
}`

/** Lightly shortened from app/Models/Shop.php in the public MediFind repository. */
export function NearbyQuery() {
  return (
    <pre
      tabIndex={0}
      aria-label="Laravel query scope that finds nearby shops"
      className="overflow-x-auto font-mono text-[0.8125rem] leading-relaxed"
    >
      <code>{code}</code>
    </pre>
  )
}
