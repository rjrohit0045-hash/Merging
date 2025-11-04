/**
 * Merges discontinuous time ranges within a given threshold.
 */

const mergeTimeRanges = (ranges, threshold) => {
  if (!ranges || ranges.length === 0) {
    return [];
  }

  ranges.sort((a, b) => a[0] - b[0]);

  let mergedRanges = [];

  mergedRanges.push(ranges[0]);

  for (let i = 1; i < ranges.length; i++) {
    
    const currentRange = ranges[i];
    const currentStart = currentRange[0];
    const currentEnd = currentRange[1];

    let lastMergedRange = mergedRanges[mergedRanges.length - 1];
    const lastMergedStart = lastMergedRange[0];
    const lastMergedEnd = lastMergedRange[1];

   
    if (currentStart <= lastMergedEnd + threshold) {
     
      
     
      const newEndTime = Math.max(lastMergedEnd, currentEnd);
      
     
      mergedRanges.pop(); 
      
      mergedRanges.push([lastMergedStart, newEndTime]);
      

    } else {
      
      mergedRanges.push(currentRange);
    }
  }

 
  return mergedRanges;
};


module.exports = {
  mergeTimeRanges,
};