from meeting_rooms_ii import Interval, minMeetingRooms


def create_interval_list(intervals: list[list[int]]) -> list[Interval]:
    return [Interval(start, end) for start, end in intervals]


def test_gets_minimum_count_for_overlapping():
    """Takes in a list with two overlapping meetings and returns correct count"""
    result = minMeetingRooms(create_interval_list([[1, 5], [4, 9]]))
    assert result == 2


def test_gets_count_for_one_meeting_room():
    """Takes in a list with no overlapping meetings and returns 1"""
    result = minMeetingRooms(
        create_interval_list([[1, 5], [6, 9], [10, 11]]))
    assert result == 1


def test_returns_zero_if_no_meetings():
    """Takes in an empty meetings list and returns 0"""
    result = minMeetingRooms([])
    assert not result


def test_handles_small_amount_of_overlapping_meetings():
    """Takes in a small list of overlapping meetings and returns correct day count"""
    result = minMeetingRooms(
        create_interval_list([[0, 30], [5, 10], [15, 20]]))
    assert result == 2


def test_handles_large_amount_of_overlapping_meetings():
    """Takes in a large list of overlapping meetings and returns correct day count"""
    result = minMeetingRooms(
        create_interval_list(
            [[1, 40], [3, 10], [5, 15], [20, 41], [44, 45]])
    )
    assert result == 3


def test_handles_various_counts_of_meeting_room_concurrency():
    """Handles rising/falling concurrency that does not end at end of day"""
    result = minMeetingRooms(create_interval_list(
        [(1, 5), (5, 10), (10, 15), (15, 20), (1, 20), (2, 6)]))
    assert result == 3
