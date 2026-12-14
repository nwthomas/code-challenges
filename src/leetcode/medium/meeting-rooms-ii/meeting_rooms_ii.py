"""
https://leetcode.com/problems/meeting-rooms-ii

Given an array of meeting time interval objects consisting of start and end times [[start_1,end_1],[start_2,end_2],...] (start_i < end_i), find the minimum number of days required to schedule all meetings without any conflicts.

Note: (0,8),(8,10) is not considered a conflict at 8.

Example 1:
Input: intervals = [(0,40),(5,10),(15,20)]
Output: 2
Explanation:
day1: (0,40)
day2: (5,10),(15,20)

Example 2:
Input: intervals = [(4,9)]
Output: 1

Constraints:
0 <= intervals.length <= 500
0 <= intervals[i].start < intervals[i].end <= 1,000,000
"""

from heapq import heappop, heappush
from typing import List


class Interval(object):
    def __init__(self, start, end):
        self.start = start
        self.end = end


def minMeetingRooms(intervals: List[Interval]) -> int:
    intervals = sorted(intervals, key=lambda x: x.start)
    heap = []
    meeting_rooms_count = 0

    for interval in intervals:
        while heap and heap[0] <= interval.start:
            heappop(heap)

        heappush(heap, interval.end)
        meeting_rooms_count = max(meeting_rooms_count, len(heap))

    return meeting_rooms_count
